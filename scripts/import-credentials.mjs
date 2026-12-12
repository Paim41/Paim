import { readFile, realpath, stat, mkdir, copyFile, writeFile, rename, rm, readdir } from "node:fs/promises";
import { join, resolve, relative, dirname, sep } from "node:path";
import { fileURLToPath } from "node:url";

const project = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const sourceArg = args.indexOf("--from");
const dryRun = args.includes("--dry-run");
if (sourceArg < 0 || !args[sourceArg + 1]) {
  console.error("Usage: node scripts/import-credentials.mjs --from <CertSync export directory> [--dry-run]");
  process.exit(2);
}
const source = resolve(args[sourceArg + 1]);
const catalogTarget = join(project, "app", "src", "data", "credentials", "catalog.json");
const previewTarget = join(project, "app", "public", "credentials", "previews");
const pattern = /^previews\/([0-9a-f]{16})\/p([1-9]\d*)-(thumb|preview)\.webp$/;
const keys = new Set(["id", "title", "issuer", "platform", "issuedOn", "addedAt", "category", "credentialKind", "credentialSubtype", "credentialId", "credentialUrl", "previewImages", "documentType", "pageCount"]);
const validDate = (v) => v === null || (typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v + "T00:00:00Z")) && new Date(v + "T00:00:00Z").toISOString().slice(0, 10) === v);
function safeUrl(value) {
  if (value === null) return true;
  if (typeof value !== "string") return false;
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();
    return ["http:", "https:"].includes(url.protocol) && !url.username && !url.password && !!host && host !== "localhost" && !host.endsWith(".local") && !host.endsWith(".internal") && !/^(?:127\.|10\.|192\.168\.|169\.254\.|0\.|172\.(?:1[6-9]|2\d|3[01])\.)/.test(host) && host !== "[::1]";
  } catch { return false; }
}
const within = (child, parent) => child === parent || (relative(parent, child) && !relative(parent, child).startsWith(".." + sep) && relative(parent, child) !== ".." && !resolve(child).startsWith("\\\\"));

try {
  const sourceReal = await realpath(source);
  const catalogPath = await realpath(join(sourceReal, "catalog.json"));
  if (!within(catalogPath, sourceReal)) throw new Error("Catalog leaves export directory");
  const bytes = await readFile(catalogPath);
  if (bytes.length > 2_000_000) throw new Error("Catalog too large");
  const catalog = JSON.parse(bytes.toString("utf8"));
  if (![1, 2].includes(catalog.schemaVersion) || !Array.isArray(catalog.certificates)) throw new Error("Invalid catalog schema");
  if (catalog.schemaVersion === 1 && catalog.certificates.length) throw new Error("Legacy entries need credential-kind review");
  const ids = new Set();
  const previewFiles = new Set();
  for (const item of catalog.certificates) {
    if (!item || typeof item !== "object" || Array.isArray(item) || Object.keys(item).some((key) => !keys.has(key))) throw new Error("Invalid public fields");
    if (item.addedAt !== undefined) throw new Error("Addition date is assigned by the website importer");
    if (typeof item.id !== "string" || !/^[0-9a-f]{16}$/.test(item.id) || ids.has(item.id)) throw new Error("Invalid or duplicate credential ID");
    ids.add(item.id);
    if (typeof item.title !== "string" || !item.title.trim() || item.title.length > 180 || typeof item.issuer !== "string" || !item.issuer.trim() || item.issuer.length > 180) throw new Error("Title and issuer required");
    for (const key of ["platform", "category", "credentialId"]) if (item[key] !== null && (typeof item[key] !== "string" || item[key].length > 180)) throw new Error(`Invalid ${key}`);
    if (!validDate(item.issuedOn) || (item.addedAt !== undefined && !validDate(item.addedAt))) throw new Error("Invalid date");
    if (!["certificate", "badge"].includes(item.credentialKind) || ![null, "professional", "specialization"].includes(item.credentialSubtype) || (item.credentialKind === "badge" && item.credentialSubtype)) throw new Error("Credential kind needs review");
    if (!safeUrl(item.credentialUrl)) throw new Error("Unsafe credential URL");
    if (!["PDF", "PNG", "JPEG", "WEBP"].includes(item.documentType) || (item.pageCount !== null && (!Number.isInteger(item.pageCount) || item.pageCount < 1 || item.pageCount > 20))) throw new Error("Invalid source document data");
    if (!Array.isArray(item.previewImages) || !item.previewImages.length || !item.previewImages.some((path) => typeof path === "string" && /-preview\.webp$/.test(path))) throw new Error("Readable preview required");
    if (new Set(item.previewImages).size !== item.previewImages.length) throw new Error("Repeated preview path");
    if (item.documentType === "PDF" && item.pageCount !== null && item.previewImages.filter((path) => /-preview\.webp$/.test(path)).length !== item.pageCount) throw new Error("PDF preview page mismatch");
    for (const path of item.previewImages) {
      const match = typeof path === "string" && pattern.exec(path);
      if (!match || match[1] !== item.id) throw new Error("Unsafe preview path");
      const file = await realpath(join(sourceReal, ...path.split("/")));
      if (!within(file, sourceReal)) throw new Error("Preview leaves export directory");
      const size = (await stat(file)).size;
      if (size < 12 || size > 5_000_000) throw new Error("Invalid preview size");
      const header = await readFile(file);
      if (header.toString("ascii", 0, 4) !== "RIFF" || header.toString("ascii", 8, 12) !== "WEBP") throw new Error("Invalid WebP preview");
      previewFiles.add(path);
    }
  }
  let previous = null;
  try { previous = JSON.parse(await readFile(catalogTarget, "utf8")); } catch (error) { if (error.code !== "ENOENT") throw error; }
  const previousById = new Map((previous?.certificates ?? []).map((item) => [item.id, item]));
  const today = new Date().toISOString().slice(0, 10);
  for (const item of catalog.certificates) item.addedAt = previousById.get(item.id)?.addedAt ?? today;
  let changed = JSON.stringify(catalog) !== JSON.stringify(previous);
  let existing = [];
  try { existing = (await readdir(previewTarget, { recursive: true, withFileTypes: true })).filter((item) => item.isFile()); } catch (error) { if (error.code !== "ENOENT") throw error; }
  if (existing.length !== previewFiles.size) changed = true;
  if (!changed) for (const path of previewFiles) {
    try {
      const parts = path.split("/").slice(1);
      const [incoming, current] = await Promise.all([readFile(join(sourceReal, ...path.split("/"))), readFile(join(previewTarget, ...parts))]);
      if (!incoming.equals(current)) { changed = true; break; }
    } catch { changed = true; break; }
  }
  console.log(JSON.stringify({ credentials: ids.size, previews: previewFiles.size, dryRun, changed }));
  if (dryRun) process.exit(0);
  if (!changed) process.exit(0);

  await mkdir(dirname(catalogTarget), { recursive: true });
  await mkdir(dirname(previewTarget), { recursive: true });
  const suffix = `${process.pid}-${Date.now()}`;
  const stage = previewTarget + `.stage-${suffix}`;
  const backup = previewTarget + `.backup-${suffix}`;
  const catalogStage = catalogTarget + `.stage-${suffix}`;
  await mkdir(stage);
  try {
    for (const path of previewFiles) {
      const target = join(stage, ...path.split("/").slice(1));
      await mkdir(dirname(target), { recursive: true });
      await copyFile(join(sourceReal, ...path.split("/")), target);
    }
    await writeFile(catalogStage, JSON.stringify(catalog, null, 2) + "\n", "utf8");
    let hadOld = false;
    try { await rename(previewTarget, backup); hadOld = true; } catch (error) { if (error.code !== "ENOENT") throw error; }
    try {
      await rename(stage, previewTarget);
      await rename(catalogStage, catalogTarget);
    } catch (error) {
      await rm(previewTarget, { recursive: true, force: true });
      if (hadOld) await rename(backup, previewTarget);
      throw error;
    }
    if (hadOld) await rm(backup, { recursive: true, force: true });
  } catch (error) {
    await rm(stage, { recursive: true, force: true });
    await rm(catalogStage, { force: true });
    throw error;
  }
} catch (error) {
  const safeMessage = error instanceof Error && !("code" in error) && !(error instanceof SyntaxError) ? error.message : "Missing or unreadable export file";
  console.error(`Import rejected: ${safeMessage}`);
  process.exit(1);
}

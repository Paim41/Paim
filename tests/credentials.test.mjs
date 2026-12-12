import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, copyFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { validateCatalog, statistics, filterCredentials, illustrationFor, credentialTypeLabel, readablePreviews } from "../app/src/lib/credentials/catalog.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const idA = "a".repeat(16), idB = "b".repeat(16), idC = "c".repeat(16);
const record = (id, title, kind = "certificate", subtype = null, pages = 1) => ({
  id, title, issuer: "Fictional Institute", platform: "Example Learning", issuedOn: "2025-05-02", addedAt: "2026-01-02", category: "Design",
  credentialKind: kind, credentialSubtype: subtype, credentialId: null, credentialUrl: null,
  previewImages: Array.from({ length: pages }, (_, i) => [`previews/${id}/p${i + 1}-thumb.webp`, `previews/${id}/p${i + 1}-preview.webp`]).flat(),
  documentType: kind === "badge" ? "PNG" : "PDF", pageCount: kind === "badge" ? null : pages,
});
const clone = (x) => structuredClone(x);
const data = [record(idA, "Fictional Course"), record(idB, "Fictional Professional Course", "certificate", "professional", 2), record(idC, "Fictional Badge", "badge")];
data[1].platform = "EXAMPLE LEARNING";
data[1].issuedOn = null;
data[1].addedAt = "2026-02-11";
data[1].credentialUrl = "https://example.invalid/verify/fictional";
data[2].platform = null;
data[2].addedAt = null;

test("empty and valid catalog; platform normalization and actual addition date", () => {
  assert.deepEqual(validateCatalog({ schemaVersion: 2, certificates: [] }), []);
  const items = validateCatalog({ schemaVersion: 2, certificates: data });
  assert.deepEqual(statistics(items), { total: 3, platforms: 1, latestAdded: "2026-02-11" });
  assert.deepEqual(statistics([]), { total: 0, platforms: 0, latestAdded: null });
});

test("search, combined filters, reset equivalent, and sort", () => {
  const base = { query: "", platform: "", kind: "", year: "", verification: "", sort: "added" };
  assert.deepEqual(filterCredentials(data, { ...base, query: "professional" }).map((x) => x.id), [idB]);
  assert.deepEqual(filterCredentials(data, { ...base, query: "fictional institute" }).length, 3);
  assert.deepEqual(filterCredentials(data, { ...base, query: "example learning" }).length, 2);
  assert.deepEqual(filterCredentials(data, { ...base, query: "design" }).length, 3);
  assert.deepEqual(filterCredentials(data, { ...base, platform: "Example Learning", kind: "certificate", verification: "available" }).map((x) => x.id), [idB]);
  assert.deepEqual(filterCredentials(data, { ...base, year: "2025", verification: "unavailable" }).map((x) => x.id), [idA, idC]);
  assert.deepEqual(filterCredentials(data, { ...base, query: "no match" }), []);
  assert.deepEqual(filterCredentials(data, base).map((x) => x.id), [idB, idA, idC]);
  assert.deepEqual(filterCredentials(data, { ...base, sort: "title" }).map((x) => x.id), [idC, idA, idB]);
});

test("artwork follows reviewed semantic type, not file extension", () => {
  assert.match(illustrationFor(data[0]), /credential-certificate-card-clay\.webp$/);
  assert.match(illustrationFor(data[1]), /credential-certificate-card-clay-alt\.webp$/);
  assert.match(illustrationFor(data[2]), /credential-badge-clay\.webp$/);
  assert.equal(credentialTypeLabel({ ...data[1], credentialSubtype: "specialization" }), "Specialization certificate");
  assert.equal(readablePreviews(data[1]).length, 2);
});

test("schema rejects duplicate IDs, unknown kind, unsafe URL, and missing PDF page", () => {
  for (const changed of [
    [data[0], data[0]],
    [{ ...data[0], credentialKind: "unknown" }],
    [{ ...data[0], credentialUrl: "file:///C:/private" }],
    [{ ...data[1], previewImages: data[1].previewImages.slice(0, 2) }],
  ]) assert.throws(() => validateCatalog({ schemaVersion: 2, certificates: changed }));
  assert.throws(() => validateCatalog({ schemaVersion: 1, certificates: data }));
});

test("import dry run accepts fictional fixtures and rejects unsafe variants", () => {
  const temp = mkdtempSync(join(tmpdir(), "paim-credentials-test-"));
  assert.ok(resolve(temp).startsWith(resolve(tmpdir())));
  const script = join(root, "scripts", "import-credentials.mjs");
  const art = join(root, "app", "public", "credentials", "art", "credential-certificate-card-clay.webp");
  const catalog = { schemaVersion: 2, certificates: clone(data).map(({ addedAt, ...item }) => item) };
  const catalogPath = join(temp, "catalog.json");
  const run = () => spawnSync(process.execPath, [script, "--from", temp, "--dry-run"], { encoding: "utf8" });
  try {
    for (const item of data) for (const path of item.previewImages) {
      const target = join(temp, ...path.split("/"));
      mkdirSync(dirname(target), { recursive: true });
      copyFileSync(art, target);
    }
    writeFileSync(catalogPath, JSON.stringify(catalog));
    assert.equal(run().status, 0);
    catalog.certificates.push(clone(data[0])); writeFileSync(catalogPath, JSON.stringify(catalog)); assert.equal(run().status, 1);
    catalog.certificates.pop(); catalog.certificates[0].credentialUrl = "javascript:alert(1)"; writeFileSync(catalogPath, JSON.stringify(catalog)); assert.equal(run().status, 1);
    catalog.certificates[0].credentialUrl = null; catalog.certificates[0].previewImages[0] = "../../private.webp"; writeFileSync(catalogPath, JSON.stringify(catalog)); assert.equal(run().status, 1);
    catalog.certificates[0].previewImages[0] = `previews/${idA}/p9-thumb.webp`; writeFileSync(catalogPath, JSON.stringify(catalog)); assert.equal(run().status, 1);
  } finally { rmSync(temp, { recursive: true, force: true }); }
});

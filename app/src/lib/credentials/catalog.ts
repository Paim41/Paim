export type CredentialKind = "certificate" | "badge";
export type CredentialSubtype = "professional" | "specialization" | null;
export type Credential = {
  id: string;
  title: string;
  issuer: string;
  platform: string | null;
  issuedOn: string | null;
  addedAt?: string | null;
  category: string | null;
  credentialKind: CredentialKind;
  credentialSubtype: CredentialSubtype;
  credentialId: string | null;
  credentialUrl: string | null;
  previewImages: string[];
  documentType: "PDF" | "PNG" | "JPEG" | "WEBP";
  pageCount: number | null;
};

const allowed = new Set(["id", "title", "issuer", "platform", "issuedOn", "addedAt", "category", "credentialKind", "credentialSubtype", "credentialId", "credentialUrl", "previewImages", "documentType", "pageCount"]);
const idPattern = /^[0-9a-f]{16}$/;
const previewPattern = /^previews\/([0-9a-f]{16})\/p([1-9]\d*)-(thumb|preview)\.webp$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function optionalText(value: unknown): value is string | null {
  return value === null || (typeof value === "string" && value.length <= 180);
}

function dateText(value: unknown): value is string | null {
  if (value === null) return true;
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  return !Number.isNaN(Date.parse(`${value}T00:00:00Z`)) && new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10) === value;
}

export function safeCredentialUrl(value: string): boolean {
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();
    if (!["http:", "https:"].includes(url.protocol) || url.username || url.password || !host) return false;
    if (host === "localhost" || host.endsWith(".local") || host.endsWith(".internal")) return false;
    if (/^(?:127\.|10\.|192\.168\.|169\.254\.|0\.|172\.(?:1[6-9]|2\d|3[01])\.)/.test(host) || host === "[::1]") return false;
    return true;
  } catch { return false; }
}

export function validateCatalog(value: unknown): Credential[] {
  if (!isRecord(value) || !Array.isArray(value.certificates) || ![1, 2].includes(value.schemaVersion as number)) throw new Error("Invalid catalog schema");
  if (value.schemaVersion === 1 && value.certificates.length) throw new Error("Legacy entries need credential-kind review");
  const ids = new Set<string>();
  return value.certificates.map((entry: unknown) => {
    if (!isRecord(entry) || Object.keys(entry).some((key) => !allowed.has(key))) throw new Error("Invalid credential fields");
    if (typeof entry.id !== "string" || !idPattern.test(entry.id) || ids.has(entry.id)) throw new Error("Invalid or duplicate credential ID");
    ids.add(entry.id);
    if (typeof entry.title !== "string" || !entry.title.trim() || entry.title.length > 180 || typeof entry.issuer !== "string" || !entry.issuer.trim() || entry.issuer.length > 180) throw new Error("Missing credential title or issuer");
    for (const key of ["platform", "category", "credentialId"]) if (!optionalText(entry[key])) throw new Error(`Invalid ${key}`);
    if (!dateText(entry.issuedOn) || (entry.addedAt !== undefined && !dateText(entry.addedAt))) throw new Error("Invalid date");
    if (entry.credentialKind !== "certificate" && entry.credentialKind !== "badge") throw new Error("Unknown credential kind");
    if (entry.credentialSubtype !== null && entry.credentialSubtype !== "professional" && entry.credentialSubtype !== "specialization") throw new Error("Invalid subtype");
    if (entry.credentialKind === "badge" && entry.credentialSubtype) throw new Error("Badge subtype mismatch");
    if (entry.credentialUrl !== null && (typeof entry.credentialUrl !== "string" || !safeCredentialUrl(entry.credentialUrl))) throw new Error("Unsafe credential URL");
    if (!["PDF", "PNG", "JPEG", "WEBP"].includes(entry.documentType as string)) throw new Error("Invalid source format");
    if (entry.pageCount !== null && (!Number.isInteger(entry.pageCount) || (entry.pageCount as number) < 1 || (entry.pageCount as number) > 20)) throw new Error("Invalid page count");
    if (!Array.isArray(entry.previewImages) || !entry.previewImages.length || entry.previewImages.some((path: unknown) => typeof path !== "string" || !previewPattern.test(path) || previewPattern.exec(path)?.[1] !== entry.id)) throw new Error("Invalid preview paths");
    const readable = entry.previewImages.filter((path: string) => /-preview\.webp$/.test(path));
    if (!readable.length || new Set(entry.previewImages).size !== entry.previewImages.length) throw new Error("Missing or repeated previews");
    if (entry.documentType === "PDF" && entry.pageCount !== null && readable.length !== entry.pageCount) throw new Error("PDF preview page mismatch");
    return entry as Credential;
  });
}

export function previewUrl(path: string) { return `/credentials/${path}`; }

export function readablePreviews(item: Credential): string[] {
  return item.previewImages.filter((path) => /-preview\.webp$/.test(path)).sort((a, b) => Number(/\/p(\d+)-/.exec(a)?.[1]) - Number(/\/p(\d+)-/.exec(b)?.[1]));
}

export function illustrationFor(item: Credential): string {
  if (item.credentialKind === "badge") return "/credentials/art/credential-badge-clay.webp";
  if (item.credentialSubtype === "professional" || item.credentialSubtype === "specialization") return "/credentials/art/credential-certificate-card-clay-alt.webp";
  return "/credentials/art/credential-certificate-card-clay.webp";
}

export function credentialTypeLabel(item: Credential): string {
  if (item.credentialKind === "badge") return "Digital badge";
  if (item.credentialSubtype === "specialization") return "Specialization certificate";
  if (item.credentialSubtype === "professional") return "Professional certificate";
  return "Certificate";
}

export function statistics(items: Credential[]) {
  const platforms = new Set(items.map((item) => item.platform?.trim().toLocaleLowerCase("en") || "").filter(Boolean));
  const additions = items.map((item) => item.addedAt).filter((value): value is string => typeof value === "string" && dateText(value)).sort().reverse();
  return { total: items.length, platforms: platforms.size, latestAdded: additions[0] ?? null };
}

export type CredentialFilters = { query: string; platform: string; kind: string; year: string; verification: string; sort: "added" | "newest" | "oldest" | "title" };

export function filterCredentials(items: Credential[], filters: CredentialFilters): Credential[] {
  const needle = filters.query.trim().toLocaleLowerCase("en");
  return items.filter((item) => {
    const haystack = [item.title, item.issuer, item.platform, item.category].filter(Boolean).join(" ").toLocaleLowerCase("en");
    return haystack.includes(needle) &&
      (!filters.platform || item.platform?.trim().toLocaleLowerCase("en") === filters.platform.toLocaleLowerCase("en")) &&
      (!filters.kind || item.credentialKind === filters.kind) &&
      (!filters.year || item.issuedOn?.startsWith(filters.year)) &&
      (!filters.verification || (filters.verification === "available") === Boolean(item.credentialUrl));
  }).sort((a, b) => {
    if (filters.sort === "title") return a.title.localeCompare(b.title) || a.id.localeCompare(b.id);
    if (filters.sort === "newest" || filters.sort === "oldest") {
      const left = a.issuedOn ?? ""; const right = b.issuedOn ?? "";
      if (!left) return 1; if (!right) return -1;
      return (filters.sort === "newest" ? right.localeCompare(left) : left.localeCompare(right)) || a.id.localeCompare(b.id);
    }
    return (b.addedAt ?? "").localeCompare(a.addedAt ?? "") || a.id.localeCompare(b.id);
  });
}

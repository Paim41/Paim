import "server-only";
import { readFileSync } from "node:fs";
import rawCatalog from "@/data/credentials/catalog.json";
import { validateCatalog, type Credential } from "./catalog";

export function readCatalog(): { credentials: Credential[]; error: boolean } {
  try {
    const fixture = process.env.NODE_ENV !== "production" && process.env.PAIM_CREDENTIALS_FIXTURE;
    const input: unknown = fixture ? JSON.parse(readFileSync(fixture, "utf8")) : rawCatalog;
    return { credentials: validateCatalog(input), error: false };
  } catch { return { credentials: [], error: true }; }
}

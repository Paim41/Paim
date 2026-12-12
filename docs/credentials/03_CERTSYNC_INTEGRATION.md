# CertSync to PAIM handoff

CertSync remains a separate local Python project. Its version 2 export is a local `catalog.json` plus approved WebP previews. It exports only records with current content hash approval, reviewed metadata, and a reviewed preview. `credentialKind` is `certificate` or `badge`; certificate `credentialSubtype` may be `professional`, `specialization`, or null. Semantic classification is set by the owner and is required before approval. Version 1 empty catalogs remain accepted for a safe transition; populated version 1 catalogs require review.

From the PAIM repository root, validate an export without changing the site:

```powershell
node scripts/import-credentials.mjs --from C:\path\to\paim-credentials\local\export --dry-run
```

After owner review and explicit authorization for the exact batch, run the same command without `--dry-run`. The importer checks schema, field allowlist, unique IDs, dates, URL safety, preview paths, WebP signatures and sizes, and confinement to the export directory. It stages the catalog and previews before replacement. The committed site catalog currently contains **zero** entries, and its preview directory is empty. A local import does not push, deploy, or publish the website.

For development only, set `PAIM_CREDENTIALS_FIXTURE` to an isolated synthetic catalog before `npm run dev`. This environment variable is ignored in production. Synthetic fixture data is kept under the ignored CertSync `audit/` directory.

## Phase 05 local synchronization

CertSync now provides an explicit private batch review manifest and a locked `sync` command. It binds owner approval to the full source hash, reviewed metadata, and exact preview hashes. The local PAIM importer rejects caller-supplied `addedAt`, assigns the actual local catalog addition date for a new entry, preserves it for existing IDs, and skips unchanged imports. The scheduled action calls this same local-only command; it cannot push or deploy. The task is registered but disabled because controlled on-demand execution remained queued. No real credential has been selected or imported.

# Phase 04 QA results — 2026-12-12

| Check | Result | Evidence |
| --- | --- | --- |
| CertSync schema/classification/approval tests | PASS | 8 Python unit tests; real export has 0 approved entries. |
| Website catalog, statistics, search, filters, sorting, artwork, import rejection tests | PASS | 5 Node tests, including isolated fictional fixture and negative import cases. |
| ESLint | PASS | `npm run lint`, exit 0. |
| TypeScript | PASS | `npx tsc --noEmit --incremental false`, exit 0. |
| Production build | PASS | `npm run build`; existing four routes, `/credentials`, and SSG detail route generated. No detail IDs generated from empty catalog. |
| Production HTTP smoke | PASS | `/`, `/projects`, `/about`, `/resume`, `/credentials`, favicon, and both existing resume page images return 200; invalid credential ID returns 404. |
| Actual public catalog/previews | PASS | Version 2 catalog contains 0 entries; public Credentials preview directory contains 0 files. |
| Desktop production rendering | PASS | Local Edge headless capture at 1440×900 shows shared chrome, three stats, toolbar, empty state, and footer. |
| Narrow viewport visual QA | BLOCKED | Edge command-line capture at nominal 390×844 appears clipped by its minimum window width. Browser protocol automation did not complete. Do not infer a CSS overflow result from that capture. |
| Desktop/Mobile V2 reference comparison | BLOCKED | `credentials-desktop-v2.webp` and `credentials-mobile-v2.png` were absent from the specified asset directory. |
| Interactive browser keyboard, Back/Forward, and detail viewer | NOT TESTED | Pure UI logic and semantic implementation were reviewed; no reliable browser automation session was available. No real approved detail route exists yet. |
| Dependency audit | BLOCKED | `npm audit --omit=dev --audit-level=moderate` could not resolve `registry.npmjs.org` (`ENOTFOUND`). |
| Lighthouse/LCP/CLS/INP | NOT TESTED | No valid measurement tool was available for this pass. |

The importer dry run accepted the isolated fictional fixture and rejected duplicate IDs, unsafe URLs, unsafe paths, unknown kinds, and missing previews. An invalid import left the existing empty catalog unchanged. Production has no fallback to synthetic data; the fixture lives under ignored CertSync `audit/`. A scan of the generated Credentials output, public Credentials assets, and committed catalog found no synthetic marker, OneDrive/CERT path, or fixture variable. No original certificate, private preview, raw extraction output, audit record, or approval evidence is in the public Credentials directories.

Visual acceptance remains pending both V2 references and reliable narrow viewport/detail interaction testing. This checkpoint is a local implementation record, not a publication or deployment approval.

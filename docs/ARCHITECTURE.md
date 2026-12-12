# PAIM architecture

Status: active, revised 2026-12-12. Historical PAIM OS architecture and phase plans are superseded and remain in Git history and `docs/phase-*/`.

The public site is an independent Next.js App Router application in `app/`. Four static routes are `/`, `/projects`, `/about`, and `/resume`. `SiteHeader` and `SiteFooter` provide shared chrome; `HeaderNav` is the only client component needed for menu interaction and active route state. `ProjectGrid` renders one public-safe project registry on Home and Projects. There is no backend, authentication, owner workspace, or dynamic private project route.

Original masters stay Git ignored in root `assets-original/`. Optimized public brand derivatives are in `app/public/brand/` and `app/public/projects/`. The local resume PDF and two page images are in `app/public/resume/`, which is Git ignored pending explicit publication approval. The Resume route checks for the local PDF at build time and displays an honest fallback when it is absent. For a later deployment, the approved PDF and both page images must be supplied before building; a code-only checkout intentionally has no personal document.

Private projects expose only approved names, artwork, and generic access labels. Their cards have no links. The verified PaimLand URL is the only external project destination. No private domains, infrastructure addresses, or credentials belong in HTML, bundles, metadata, or fallbacks.

CSS provides the sculptural background, Bento grid, responsive layout, sticky header, and motion preference handling. No WebGL, 3D runtime, PDF rendering framework, or new state library is used.

## Phase 04 Credentials integration

The site now also owns `/credentials` and catalog-backed `/credentials/[id]` routes. `app/src/lib/credentials/` validates the version 2 approved catalog and computes public statistics, filters, and artwork selection. `app/src/data/credentials/catalog.json` and `app/public/credentials/previews/` are the only publication handoff targets. The real catalog is empty. `scripts/import-credentials.mjs` validates local CertSync exports before copying the public subset. A development-only synthetic fixture can be selected outside production; no backend or separate website was added. See `docs/credentials/` for the exact contract and QA.

Phase 05 extends only the handoff: the importer owns `addedAt` and skips identical validated packages. CertSync owns private batch review, lock, local logs, and disabled Windows scheduling. No website data fetch, backend, or remote synchronization was added.

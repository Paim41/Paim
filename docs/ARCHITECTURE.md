# PAIM OS architecture

Approved foundation: **Option C**, an independent Next.js App Router application under `app/`. See `phase-00/07_FOUNDATION_DECISION.md`. No BymanOS code, manifest, lockfile, or assets were copied. Phase 01 contains only a Server Component development preview; the sections below are future contracts, not implemented features.

## Routing and rendering

Use explicit public routes for the hub, project library, and project detail (`/projects/[slug]`). Reserve `/owner/...` for a later protected workspace; do not create owner pages before authentication, authorization, and RLS are designed and tested. Put locale in the route (`/en/...`, `/ms/...`) or use an equivalent explicit locale segment after its redirect/fallback behavior is specified. Keep translated content in EN/MS dictionaries and project translations, with no private records in client bundles.

Each selected project needs a canonical URL. Navigate with Next.js `Link` or router actions so direct load, refresh, Back, and Forward render the same selected state. Focus Mode and mobile details should derive from route state rather than an isolated boolean. Avoid a catch-all that maps private IDs into public UI. Server Components are default; add Client Components only for pointer/keyboard interactions that need them.

## Project registry and privacy

The future registry has exactly four initial identities: PaimLand / Portfolio, Hermad HQ, Homedroid, METROPOLIS. Treat identity and desired visibility as schema requirements, **not** permission to place private records in static public source. Phase 01 renders no registry. For a future public fallback, include only verified public-safe data: PaimLand's name, public status, and `https://portfolio.paim.my`. Do not publish private project titles, proposed domains, internal addresses, or unpublished details through HTML, RSC payloads, API responses, metadata, client bundles, search indexes, image URLs, or fallback JSON.

Future source of truth may use `projects`, `project_translations`, `domains`, `project_media`, `audit_logs`, `owner_settings`, and Supabase `auth.users`. Public queries must filter both published state and public visibility at the database and server boundaries. Private queries require single-owner identity, verified AAL2, server authorization, and RLS. Do not use shared caching for private pages. Domain Manager is a registry, not DNS automation. External projects remain independent and are opened only by user action.

## Code and assets

Current code lives in `app/src/app/` with TypeScript, Tailwind, ESLint, and the `@/*` alias. Add `src/components/`, `src/data/`, `src/dictionaries/`, `src/lib/`, and `src/types/` only when a feature needs them. Do not prebuild empty abstractions. Original master assets stay under root `assets-original/`, outside the app and ignored by Git until usage permission is confirmed. A later approved copy to `app/public/brand/` must preserve their identity and meet performance budgets without changing masters.

Targets from `MASTER_BLUEPRINT_V2.md`: Lighthouse ≥90, LCP ≤2.5s, field INP ≤200ms, CLS ≤0.1, initial compressed JS preferably ≤200KB, initial resources preferably ≤1MB, background ≤250KB, project icon ≤50KB, decorative boot delay ≤1.5s. Measure in production mode; none is presumed achieved.

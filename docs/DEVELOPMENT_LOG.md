# Development log

## 2026-12-11 — Phase 00 foundation audit

Status: COMPLETE as an audit, with measurements and test limitations documented. Initial workspace contained only three Hermad image assets. Git/Node/npm verified on Windows. Cloned `https://github.com/byma4n/bymanOS` to `upstream/bymanOS` at `56747fac5473fb0d3f10051f9142287a8837a931`. Read upstream instructions, license, manifests, architecture, and relevant source. Installed locked dependencies with scripts disabled. Lint, TypeScript, and production build passed. Production browser smoke covered five viewports, desktop deep link and mobile launch; URL synchronization failed. `npm audit` reported 2 critical, 6 high, 9 moderate package entries. Baseline resource sizes were sampled; Lighthouse, Core Web Vitals, CPU, and RAM attribution were not measured. See `phase-00/` reports.

Decision: Option C, independent lightweight Next.js foundation, weighted 96/100 estimated suitability. Phase 01 is planned, not started. No PAIM OS feature, production service, DNS change, portfolio edit, or upstream source edit was made. Awaiting owner approval for Phase 01.

## 2026-12-11 — Phase 01 project initialization

Status: COMPLETE for the approved initialization scope. Created `app/` with official Next.js 16.5.1 empty scaffold, React 19.3.1, TypeScript, Tailwind, ESLint, npm lockfile, `src/`, and `@/*`. Added a temporary PAIM OS development preview and portfolio link. Initialized a local root Git repository without remote or commit; ignored upstream, unpublished master assets, audit artifacts, dependencies, build output, and local env files. No BymanOS component or asset was copied.

`npm install --ignore-scripts` completed; full and production-only `npm audit` found zero advisories. Lint, TypeScript, and production build passed. Production browser smoke at desktop and two mobile sizes passed with no horizontal overflow. One browser favicon 404 remains because an original approved favicon was not published. Warm-cache JS encoded-body sample was 136,732 bytes; cold transfer, Lighthouse, and Core Web Vitals were not measured. Details: `phase-01/01_INITIALIZATION_REPORT.md` and `phase-01/02_DEPENDENCY_BASELINE.md`. No Phase 02 features, cloud resources, deployment, DNS, portfolio, or upstream changes. Awaiting owner approval for Phase 02.

## 2026-12-11 — Phase 02 Spatial Glass foundation

Status: COMPLETE for approved local visual work. Created local Phase 01 baseline commit `4ba12b3` before implementation. Added CSS tokens, restrained spatial background, glass canvas and portfolio panel, EN/MS dictionaries, persistent Full/Balanced/Eco presets, session-only skippable boot with reduced-motion bypass, and temporary text favicon. Original Hermad assets stayed unchanged and unpublished; no private project metadata or orbital nodes were added.

Final lint, TypeScript, and production build passed. Five viewport browser checks passed without horizontal overflow; boot, refresh, skip, reduced motion, language, preset persistence, keyboard, favicon, and portfolio click destination were verified. Cold local transfer was 148,835 bytes total; encoded JS was 139,181 bytes, 2,449 bytes above the Phase 01 warm encoded baseline. Lighthouse/CPU/RAM were not measured. See `phase-02/03_QA_AND_PERFORMANCE.md` and local screenshots in `audit-artifacts/phase-02/`. No deployment, DNS, portfolio, upstream, or cloud changes. Phase 03 awaits owner approval.

## 2026-12-11 — Phase 03 orbital navigation

Status: COMPLETE for approved local scope. The owner explicitly authorized use of the three Hermad branding masters, including a future public PAIM OS website, and optimized derivatives for branding/favicon/boot/About while preserving originals and forbidding mascot redesign. Recorded this in `phase-01/03_ASSET_INVENTORY.md`; original hashes were verified. Created local Phase 02 checkpoint commit `e193111` before Phase 03 work.

Added a data-driven SVG/CSS public orbit, accessible project buttons and list fallback, URL-backed Focus Mode, mobile bottom sheet, and safe public routes for PaimLand and METROPOLIS. Private project records remain outside the public app. Final lint, TypeScript, build, full and production npm audit passed (0 advisories). Five viewports passed overflow checks. Browser routing, keyboard focus, EN/MS, reduced motion, boot, and mobile presentation passed. Cold total transfer 183,254 B, encoded JS 146,450 B; local FCP/LCP 108 ms and CLS 0. Lighthouse not measured. Details and screenshots: `phase-03/03_QA_AND_PERFORMANCE.md` and local `audit-artifacts/phase-03/`. No deployment, DNS, portfolio, upstream, or cloud change. Phase 04 is planned only and awaits owner approval.

## 2026-12-11 — Phase 04 bilingual public workspace

Status: COMPLETE for approved local scope. Resolved the Phase 03 mobile accessibility condition with a native modal Focus Sheet, explicit focus containment, inert background, Escape and focus return. Preserved the signature orbit and authorized Hermad branding. Added shared public navigation, Project Library, About, on-demand local Command Palette, bilingual public project content, public metadata/robots, and localized loading/error/not-found views. Only PaimLand and METROPOLIS appear in public application data; portfolio launch remains verified and the concept has no invented URL.

Final ESLint, TypeScript, production build, full audit, and production audit passed; both audits found 0 vulnerabilities. Five viewport Library checks had no horizontal overflow. Browser checks covered mobile modal and desktop Focus Mode, route history, search keyboard and touch navigation, EN/MS, Eco persistence, reduced motion, boot, public output privacy, and normal-route console (0 errors/warnings). Cold total transfer 199,708 B and encoded JS 154,550 B; local FCP/LCP 72 ms, CLS 0. Lighthouse and total CPU/process RAM not measured. See `phase-04/03_QA_AND_PERFORMANCE.md` and local screenshots. No deployment, DNS, portfolio, upstream, or cloud change. Phase 05 is planned only and awaits owner approval.

## 2026-12-11 — Phase 04.1 English-only and visual refinement

Status: COMPLETE for approved local scope, pending owner visual approval. Removed EN/MS UI and project translations, language switcher/state/persistence, and localized search logic. Kept the public/privacy boundary and Phase 04 route behavior. Refined the Spatial Glass orbit, compact navigation, mobile node grid, project ledger, About, command palette, and boot ambience without adding dependencies. Authorized Hermad masters retained their hashes; missing project logos remain temporary text marks.

Final ESLint, TypeScript, production build, full and production npm audit passed (0 vulnerabilities). Production browser checks covered responsive layouts, modal focus and keyboard behavior, boot, presets, public routes and privacy; five public routes returned 200 with no console errors/warnings. Local 1440×900 cold transfer was 200,057 B, encoded JS 153,476 B, warm transfer 300 B, FCP/LCP 76 ms, CLS 0. Lighthouse and field INP were NOT MEASURED. See `phase-04.1/` reports and ignored local screenshots in `audit-artifacts/phase-04.1/`. No deployment, push, DNS, portfolio, upstream, or Lovable change. Stop before Phase 05 pending owner approval.

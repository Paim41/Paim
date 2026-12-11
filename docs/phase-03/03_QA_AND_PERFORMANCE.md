# Phase 03 QA and performance

Checked 2026-12-11 against the local production build (`npm start`), after the final focus-restoration fix. No deployment was made.

## Quality and security

| Check | Result |
|---|---|
| `npm run lint` | PASS, exit 0 |
| `npx tsc --noEmit` | PASS, exit 0 |
| `npm run build` | PASS, exit 0; `/`, two static public project routes, icon, and 404 generated |
| `npm audit --audit-level=low` | PASS, 0 vulnerabilities |
| `npm audit --omit=dev --audit-level=low` | PASS, 0 vulnerabilities |
| Public source scan | No private planned project names or excluded reference projects in `app/src` or `app/public` |
| Unknown project URL | HTTP 404 |

## Interaction and visual checks

Production browser checked 1440×900, 1366×768, 768×1024, 390×844, and 360×800. Document scroll width never exceeded viewport width. Desktop orbit, tablet stack, and 360 px mobile focus sheet were visually inspected. Screenshots: `audit-artifacts/phase-03/desktop-1440.png`, `tablet-768.png`, `mobile-360-focus.png`, `boot-first-visit.png` (local, Git-ignored).

PaimLand selection reached `/projects/paimland` and displayed the verified portfolio URL. METROPOLIS selection reached `/projects/metropolis` with no launch link and an explicit unavailable message. Escape closed Focus Mode and returned focus to the selected button. Back, Forward, direct refresh, list toggle, EN/MS copy, reduced-motion boot bypass, and first-visit boot completion were verified. Browser console had 0 application errors; two deprecated Performance API warnings arose from the QA probe.

WCAG contrast calculations on opaque token pairs: muted text on midnight surface 9.29:1; main text on midnight 14.21:1; ice-blue labels on midnight 8.98:1; muted text on project nodes 8.48:1; dark text on ice-blue launch 11.21:1. Semi-transparent composited pixels were not individually sampled.

## Resource budget, local sample

Cold cache disabled, then two reloads with cache enabled, production server at 1440×900:

| Metric | Cold | Warm | Target |
|---|---:|---:|---:|
| Total transferred | 183,254 B | 300 B | Preferably ≤1 MB |
| JavaScript encoded body | 146,450 B | 146,450 B cached | Preferably ≤200 KB |
| JavaScript transferred | 148,550 B | 0 B | — |
| Image transfer | 5,702 B | 0 B | — |
| Resource requests | 13 | 12 cached | — |

Encoded JS rose 7,269 B from the comparable Phase 02 sample of 139,181 B, within the preferred 200 KB budget. A local browser sample measured FCP 108 ms, LCP 108 ms, CLS 0; these are lab timings on a warm local machine, not field Core Web Vitals. Chrome DevTools `Performance.getMetrics` at 1.45 seconds reported ScriptDuration 0.01368 s, TaskDuration 0.059977 s, JSHeapUsedSize 7,890,588 B, and JSHeapTotalSize 12,283,904 B; this is renderer JS heap, not total browser or process RAM. Boot completed by ~1.1 s in the sampled Balanced mode, under 1.5 s. Lighthouse Performance: **NOT MEASURED** (Lighthouse tooling unavailable). Total CPU usage and process RAM: **NOT MEASURED**. No continuous polling, real-time 3D, or external preload was added.

Remaining limitation: the mobile bottom sheet uses a nonmodal focus model, so background controls remain reachable by keyboard while it is open. The sheet has a close control and Escape path. This should be revisited if later phases turn it into a true modal dialog.

Phase 04 follow-up: the mobile sheet was converted to a native modal with explicit focus cycling and inert background. See `../phase-04/01_ACCESSIBILITY_HOTFIX.md` for verification.

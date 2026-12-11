# Phase 04 QA and performance

Checked 2026-12-11 against a local production build (`npm start`). PASS, FAIL, BLOCKED, and NOT TESTED reflect actual outcomes. No deployment.

## Quality and security

| Check | Outcome |
|---|---|
| `npm run lint` | PASS, exit 0, no errors or warnings |
| `npx tsc --noEmit` | PASS, exit 0 |
| `npm run build` | PASS, exit 0; home, Library, About, two static public project routes, robots, and 404 generated |
| `npm audit --audit-level=low` | PASS, 0 vulnerabilities |
| `npm audit --omit=dev --audit-level=low` | PASS, 0 vulnerabilities |
| Public source, built server/static output scan | PASS, no private planned names or excluded reference projects |
| Public responses `/`, `/library`, `/about`, two project routes, `/robots.txt` | PASS, HTTP 200 and no private-name matches |
| Unknown project URL | PASS, HTTP 404 and localized not-found view |
| Normal-route browser console | PASS, 0 errors and 0 warnings; deliberate 404 request emitted its expected network error |

## Navigation, accessibility, and bilingual checks

| Check | Outcome |
|---|---|
| Five viewports: 1440×900, 1366×768, 768×1024, 390×844, 360×800 | PASS, no horizontal overflow on Library; representative home, About, palette, and mobile focus views inspected |
| Mobile Focus Sheet | PASS, native modal, background inert, initial focus in dialog, Tab/Shift+Tab contained, Escape close, focus returned to node |
| Desktop Focus Mode | PASS, nonmodal side panel and close focus |
| Orbit, Library cards, project details | PASS, two public records only; concept has no launch |
| Direct links, refresh, Back/Forward | PASS for public project routes; Library and About direct loads passed |
| Portfolio launch | PASS, clicked link navigated to verified `https://portfolio.paim.my/` in an intercepted browser request |
| Command Palette | PASS, Ctrl+K, visible mobile trigger, bilingual keyword search, arrows, Enter, Escape, focus containment/return, empty result |
| Mobile touch navigation | PASS, CDP touch event activated Library link at 360 px |
| EN/MS | PASS, Library, descriptions, About, palette, empty state, document `lang`, and localized title after hydration; preference survived reload |
| Appearance persistence | PASS, Eco selected and applied; Full/Balanced behavior inherited from Phase 03, not separately retested this phase |
| Reduced motion | PASS, boot hidden and decorative animation reduced |
| First-visit boot | PASS, displayed, forced skip completed, refresh did not replay |
| Loading and error views | NOT TESTED in browser; compiled and present, but no artificial failure was introduced |
| Library empty branch | NOT TESTED; public registry currently has two records |

Text uses the existing high-contrast Spatial Glass tokens. Earlier sampled token pairs ranged from 8.48:1 to 14.21:1; a new automated WCAG audit was NOT TESTED. Screenshots visually inspected: `audit-artifacts/phase-04/universe-desktop-1440.png`, `library-desktop-1440.png`, `library-mobile-360.png`, `about-mobile-360.png`, `focus-mobile-360.png`, and `palette-mobile-360.png` (local, Git-ignored).

## Local production resource sample

Chrome at 1440×900, cold cache disabled and two reloads with cache enabled, same transfer method as Phase 03:

| Metric | Cold | Warm | Target |
|---|---:|---:|---:|
| Total transfer | 199,708 B | 6,002 B | Preferably <1 MB |
| Encoded JavaScript body | 154,550 B | 154,550 B cached | Preferably <200 KB |
| JavaScript transfer | 157,550 B | 0 B | — |
| Image transfer | 5,702 B | 5,702 B | — |
| Resource requests | 22 | 16 | — |

Relative to Phase 03, cold total transfer increased 16,454 B and encoded JavaScript increased 8,100 B. The warm sample transferred one small image again; cache behavior can vary. Local FCP/LCP sampled 72 ms and CLS 0 on this machine, not field Core Web Vitals. Chrome renderer metrics at 1.45 s: ScriptDuration 0.012269 s, TaskDuration 0.074355 s, JSHeapUsedSize 6,758,604 B, JSHeapTotalSize 8,720,384 B. These are renderer JS heap and task samples, not total process RAM or CPU utilization. Lighthouse Performance, total CPU usage, and process RAM: **NOT MEASURED** (tooling unavailable). The existing Balanced boot remains below its 1.5 s design limit; no continuous polling, WebGL, external preloading, or search service was added.

Remaining limits: static server metadata starts in English because locale preference is client-side; the document language and title update after hydration. The intended production domain has not been verified for this app, so no sitemap or canonical production URL was published. Approved project logos are still unavailable, so Library cards use labelled text placeholders.

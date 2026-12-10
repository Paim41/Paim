# Phase 02 QA and performance

Tested 2026-12-11 (Asia/Kuala_Lumpur) against `npm run build` + `npm run start -- --hostname 127.0.0.1 --port 3000` on Windows, using isolated Playwright browser contexts. Test artifacts: `audit-artifacts/phase-02/desktop-1440.png` and `mobile-360.png` (local, Git-ignored).

| Check | Result and evidence |
|---|---|
| ESLint / TypeScript / production build | PASS: `npm run lint`, `npx tsc --noEmit`, `npm run build`; static `/` and `/icon.svg` routes |
| Five viewport layouts | PASS: 1440×900, 1366×768, 768×1024, 390×844, 360×800; no document horizontal overflow; heading and portfolio action visible; Settings panel fits within 360×800 |
| Styling and screenshots | PASS: glass blur/border computed; open Settings verified opaque (`rgb(23, 36, 60)`, no blur); final desktop and mobile screenshots inspected |
| Portfolio action | PASS: click initiated navigation to `https://portfolio.paim.my/` in an intercepted browser test; remote site availability NOT TESTED |
| Boot | PASS: visible before hydration on first visit; automatic finish, Skip button, session-only display, no refresh replay |
| Reduced motion | PASS: no boot on first reduced-motion visit; computed transition duration effectively zero |
| Language and presets | PASS: EN→MS updates text and `html.lang`; language and Eco persist on reload; Full/Balanced/Eco use 18/10/0px blur |
| Keyboard and controls | PASS: Tab reached EN, MS, Settings; Enter opened Settings; Escape and Close settings both closed it; Skip received focus during boot; EN/MS both updated document language |
| Contrast | PASS for sampled token pairs: 14.21:1 primary text, 9.29:1 muted on Midnight, 6.94:1 muted on lighter sampled panel, 11.21:1 action text |
| Favicon / console | PASS: `/icon.svg` returned HTTP 200; 0 console errors and 0 warnings in final check |
| Private metadata | PASS: source search found no private project names/domains in `app/src` or `app/public` |

## Production resource sample

Same Resource Timing method used for the Phase 01 encoded-JS baseline. In a new isolated 1440×900 browser context, Chrome DevTools cache was disabled for a cold navigation, then enabled for repeated warm navigation. Values are bytes. `encodedBodySize` is compressed resource body size, while `transferSize` includes transfer overhead and cache effects.

| Metric | Cold | Warm |
|---|---:|---:|
| Initial JS resources | 6 | 6 |
| JS encoded body | 139,181 | 139,181 |
| JS network transfer | 140,981 | 0 (cache) |
| Total document + resources network transfer | 148,835 | 300 |
| Non-document resource requests recorded | 8 | 7 |

Phase 01 warm encoded JS was **136,732 bytes**; Phase 02 is **2,449 bytes higher** by the same method. Initial encoded JS remains below the preferred 200KB budget and cold total transfer below 1MB in this local sample. Background image transfer is 0 because the background is CSS. These results are for the current preview and do not predict Phase 03. The boot's configured decorative duration is 990ms Balanced / 1290ms Full, below 1.5s; a first-visit test observed 1,573ms from navigation start to overlay removal, which also includes navigation and hydration time.

A local first-visit desktop PerformanceObserver sample before the final control-style refinement reported FCP/LCP **224ms** and CLS **0**. It may record the underlying/boot content before the introduction ends, so it is not a reliable measure of perceived workspace readiness or field Core Web Vitals. Lighthouse, mobile throttled LCP/CLS, real-world INP, browser-process RAM delta, idle CPU, and animation CPU were **NOT MEASURED**; no suitable existing Lighthouse setup was present. No production deployment measurement was made.

Remaining limitations: Hermad asset authorization is pending, private project and orbital features are intentionally absent, storage-blocked browsers may replay boot, and full automated accessibility/device performance audits remain for later phases.

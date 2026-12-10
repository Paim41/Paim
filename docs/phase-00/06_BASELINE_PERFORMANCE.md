# Baseline checks and performance

Environment: Windows NT 10.0.26300.0, Node v24.16.0; upstream commit `56747fac`; production `next build` and `next start` on `127.0.0.1:3000`; isolated Playwright browser context. These are local laboratory observations, not field Core Web Vitals.

| Check | Outcome |
|---|---|
| `npm ci --ignore-scripts --no-audit --no-fund` | PASS; 448 packages installed |
| `npm run lint` | PASS; exit 0, no diagnostics |
| `npx tsc --noEmit` | PASS; exit 0 |
| `npm run build` | PASS; Next 16.3.0 compiled; `/[[...slug]]` dynamic route |
| Production server startup | PASS; loopback, ready in 505ms in tested run |
| Five viewport loads | PASS at 1440×900, 1366×768, 768×1024, 390×844, 360×800 |
| Document horizontal overflow | PASS; none at five tested sizes (`scrollWidth > innerWidth` false) |
| Desktop deep link `/projects` | PASS; route loads Projects window |
| Desktop close / URL synchronization | FAIL; closing leaves URL at `/projects` |
| Mobile Projects launch | PASS; button opens Projects app, URL stays `/` |
| Back/Forward reflects app state | FAIL by code inspection; no router/history updates on launch/close |
| Browser console | 0 errors; 5 preload-not-used warnings over repeated navigations |
| Network | CDN Font Awesome loaded; one image request aborted during viewport transition, subsequent request succeeded |
| Search and keyboard use | PARTIAL: desktop search opened, filtered `projects` to one result, and Escape closed it; full keyboard accessibility/focus management NOT TESTED |

The boot source simulates 2,500ms progress plus 300ms hold and 800ms exit fade. Browser checks waited 3.9s after navigation; boot no longer obscured the page then. It replays on reload. No skip or reduced-motion branch exists. This is a source-derived duration, not a measured visual timing trace.

Production browser resource sample, desktop at 1440×900 after load: 1 document + 12 resource entries (image, CSS, 6 JS, Font Awesome CSS and 2 fonts, favicon). Resource Timing `encodedBodySize` for six JS resources sums to **257,736 bytes**; CSS 13,880 bytes; optimized wallpaper sample 69,974 bytes; two external Font Awesome fonts 276,904 bytes combined. The listed resource encoded sizes including favicon sum to about **662.6 KB**, excluding document body and any unlisted requests. `transferSize` was zero for most resources because of browser caching, so this is **not a cold-network transfer measurement**. Built `.next/static/chunks` files total **1,053,377 bytes on disk** across eight files, including files that may not be initial-path requests. Bundled `public/background/bg.png` is 139,374 bytes. Largest bundled upstream asset is `public/screenshot/desktop.png` at 671,165 bytes; no bundled audio was found.

No valid Lighthouse score, LCP, CLS, TBT, real-world INP, cold transfer total, browser/process RAM delta, idle CPU, animation CPU, or mobile throttled performance was measured. Browser JS heap snapshots (about 11–13 MB in two warm samples) are insufficient for app-level memory attribution and are not used as a benchmark. Future targets remain ≥90 Lighthouse, LCP ≤2.5s, INP ≤200ms, CLS ≤0.1, initial compressed JS preferably ≤200KB, initial resources preferably ≤1MB, background ≤250KB, icons ≤50KB, boot decorative delay ≤1.5s. None is claimed achieved.

# PAIM Visual QA Report

## 2026-12-12 — Final Visual Recovery V2.0 (current)

The sections dated 2026-12-11 below are historical for the superseded single-page build. Current pages are `/`, `/projects`, `/about`, and `/resume`.

### Rendered visual review

PASS: inspected Playwright full-page captures at desktop 1440×900 and mobile 390×844 for all four routes, plus Home at tablet 768×1024 and narrow 320×800. The desktop Home retains the sculptural background, original mascot/emblem, pastel asymmetric Bento grid, and clay surfaces. Projects and About share the same material and type system; the footer contains only copyright. The supplied PaimLand and Homedroid icons replace earlier placeholders. Artwork sits inside cards with separate sizes and breathing room. The mascot base fade was narrowed after inspection.

PASS: Home tested at 1440×900, 1366×768, 1024×768, 768×1024, 390×844, 360×800, and 320×800: no horizontal overflow, four cards, no broken images, and sticky header top 12–14px after scrolling 600px. Projects, About, and Resume also showed no overflow or broken images at 1440×900, 1024×768, 768×1024, 390×844, 360×800, and 320×800. These automated checks do not substitute for owner aesthetic approval.

PASS: mobile menu opened, navigated to Projects, closed, and showed correct route state; browser Back restored Home. Direct URL navigation to all four routes and their page titles worked. Home project links were `/resume` and verified `https://portfolio.paim.my`; the two private cards had zero links/buttons. The local PDF returned HTTP 200, `application/pdf`, 524,442 B; Open and Download actions reference it, and both page images rendered. The resume image viewport can scroll horizontally on narrow mobile for readable text.

PASS: `npm run lint`, `npx tsc --noEmit`, `npm run build`; all four routes were statically generated. BLOCKED: `npm audit --audit-level=moderate` and `npm audit --omit=dev --audit-level=moderate` because registry DNS returned `ENOTFOUND`. NOT MEASURED: Lighthouse scores and current CLS. A local production browser Home sample measured 153,347 B encoded JS, 404,202 B transferred, 27 requests, and 420 ms LCP; warm navigations to other routes are not comparable cold-load measurements.

The prior extension-injected `bis_skin_checked` hydration warning was not reproduced in clean Playwright. Development mode emitted a Next Image LCP advisory for the second resume image during full-page capture; it did not report an app error. Do not suppress diagnostics.

Evidence: `audit-artifacts/paim-final-recovery-v2/` contains `home-desktop-1440.png`, `home-mobile-390.png`, `home-tablet-768.png`, `home-mobile-320.png`, and desktop/mobile captures for Projects, About, and Resume. Resume captures and private PDF renderings are Git ignored and must stay local. Owner visual approval and resume publication approval remain outstanding.

---

Date: 2026-12-11
Scope: Visual refinement, asset integration verification, responsive layout, functionality, accessibility, security, and performance QA of `app/` against `assets-original/paim-desktop-v2.png`.

## 1. Visual comparison (Initial vs. Final vs. V2 Mockup)

### Initial implementation findings (from `audit-artifacts/paim-refinement/initial/`)
- **Tablet hero shadow bleed**: At `768×1024`, `.hero-mascot` drop shadow and lower edge leaked below `.hero` onto the `"destinations"` word in the `Featured Projects` subtitle.
- **Hero waves**: Initial rotated CSS oval divs looked stiff and cut across the canvas with a flat diagonal shadow line.
- **Mascot burst accents**: On mobile (`390px`, `360px`, `320px`), the 3 white accent marks drifted left while the mascot shifted right of center.
- **Header & buttons**: Missing vertical divider beside the PAIM emblem; card action buttons used tiny Unicode `↗` and `◎` instead of the V2 square-arrow and globe icons; primary button used raw `→`.
- **Footer placement**: Footer sat below the About bar rather than integrated inside the unified bottom clay capsule shown in `paim-desktop-v2.png`.
- **PaimLand placeholder**: Dashed wireframe box had a stark appearance and sat close to card copy at narrow widths (`320px`, `1440px`).
- **Mobile nav**: Native `<details>` menu stayed open after clicking `#projects` or `#about` and lacked `Escape` key handling.

### Final implementation fixes (verified in `audit-artifacts/paim-refinement/final/`)
- Replaced CSS rotated ovals with layered inline SVG sculptural waves (`wave-back`, `wave-front`) using opaque pearl-silver gradients plus `overflow: hidden` on `.hero-art` and bottom alpha fade on `.hero-mascot`, eliminating all shadow bleeds and ghosted legs across every viewport.
- Anchored `.hero-accent` marks relative to the centered mascot container so they stay aligned with the mascot on desktop, tablet, and mobile.
- Added the subtle hairline divider next to the chrome PAIM emblem in `.topbar` and switched to a zero-transfer system UI sans stack for cleaner geometric headings.
- Added crisp inline SVG globe, padlock, arrow, and open-square icons matching V2; refined the 3-line Resume document relief; refined PaimLand's reserved pedestal and Homedroid's neutral architectural house clay placeholder; adjusted Hermad HQ's original robot framing.
- Unified `About PAIM` and `<footer>` into `.bottom-capsule` matching V2 on desktop and stacking cleanly on tablet/mobile; updated `/resume` to share the same Silver Clay header and bottom capsule.
- Added `app/src/components/MobileNav.tsx` with `aria-expanded`, `Escape` focus return, outside click dismissal, and close-on-navigation.

### Remaining visual differences vs. `paim-desktop-v2.png`
- **PaimLand illustration**: Reserved translucent clay pedestal (`Artwork pending`) remains in place until owner-approved PaimLand artwork is provided.
- **Homedroid icon**: Neutral temporary architectural house icon (`Icon pending`) remains in place until `Homedroid-Custom-Icon.png` is provided.
- **Private card descriptions**: Show generic `"Private access"` labels instead of internal infrastructure descriptions (`PAIM_MASTER_BLUEPRINT.md` rule).
- **Hermad robot pose**: Uses the approved `hermad-mascot-3d.webp` asset directly without redrawing or altering the character.

## 2. Responsive test outcomes

Verified in headless Chrome 1440×900 down to 320px with `scrollWidth <= innerWidth` and visual inspection of every capture:

| Viewport | `scrollWidth` / `innerWidth` | `scrollHeight` | Horizontal Overflow | Result |
|---|---:|---:|---|---|
| `1440×900` (desktop) | `1425 / 1440` | `963` | `false` | PASS |
| `1366×768` (laptop) | `1351 / 1366` | `961` | `false` | PASS |
| `768×1024` (tablet) | `753 / 768` | `1225` | `false` | PASS |
| `390×844` (mobile) | `390 / 390` | `1855` | `false` | PASS |
| `360×800` (mobile) | `360 / 360` | `1876` | `false` | PASS |
| `320×640` (narrow) | `320 / 320` | `1852` | `false` | PASS |
| `/resume` (`1440×900`) | `<= 1440` | `900` | `false` | PASS |

## 3. Functionality & accessibility checks

- **Navigation**: `Home` (`#home`), `Projects` (`#projects`), `About` (`#about`), and `Explore Projects` (`#projects`) verified.
- **Destinations**: `View Resume` -> `/resume` (HTTP 200, provisional content, no fabricated info or PDF download); `Visit PaimLand` -> `https://portfolio.paim.my` (`target="_blank"`, `rel="noopener noreferrer"`).
- **Private cards**: `Homedroid` and `Hermad HQ` contain `0` links or buttons (non-launchable).
- **Obsolete routes**: `/library`, `/about`, and `/projects/paimland` return HTTP `404`.
- **Mobile nav**: Tested at `390×844` — opens (`aria-expanded="true"`), closes on `Escape` and returns focus to toggle button (`focusOnTrigger: true`), closes on clicking `#projects` and navigates to `#projects`.
- **Headings & images**: Semantic `H1` -> `H2` -> `H3` hierarchy; all 3 images load cleanly (`complete: true`, non-zero natural dimensions) with descriptive `alt` text.
- **Touch targets**: All nav links and buttons meet `>= 44px` height (`44px`–`56px`).
- **Reduced motion**: Emulated `prefers-reduced-motion: reduce` verified `scrollBehavior: "auto"` and `.clay-button` `transitionDuration: "0s"`.
- **Console & network errors**: `0` console errors, `0` uncaught exceptions, `0` failed requests.
- **Privacy scan**: `0` forbidden strings (`PAIM OS`, `METROPOLIS`, `bymanOS`, `supabase`, internal hosts/ports).

## 4. Build, security & performance measurements

- **ESLint (`npm run lint`)**: PASS (0 errors/warnings).
- **TypeScript (`npx tsc --noEmit`)**: PASS (0 errors).
- **Production build (`npm run build`)**: PASS (static `/`, `/resume`, `/icon.png`, `/robots.txt`, `/_not-found`).
- **Security audits** (executed with network access):
  - `npm audit --audit-level=moderate`: PASS (`found 0 vulnerabilities`).
  - `npm audit --omit=dev --audit-level=moderate`: PASS (`found 0 vulnerabilities`).
- **Build-file sizes (`.next/static/`)**: JS `612,728 B` raw / `193,114 B` gzip; CSS `17,426 B` raw / `4,887 B` gzip.
- **Local browser transfer (`1440×900`, headless Chrome, local `next start`, not production field data)**:
  - Cold cache: `19` requests, `270,871 B` total transfer (`0.26 MB`), `156,854 B` encoded JS, `5,270 B` encoded CSS, `95,902 B` encoded images, `5,907 B` encoded HTML.
  - Warm reload: `19` requests, `42,122 B` total transfer, `0 B` encoded JS.
  - Local timing/stability: FCP `188 ms`, LCP `204 ms`, CLS `0`.
- **Lighthouse Performance & Accessibility**: `NOT MEASURED` (Lighthouse CLI is not installed locally and no extra dependencies were installed per scope boundaries).

## 5. Screenshot artifacts

- Initial captures: `audit-artifacts/paim-refinement/initial/` (`desktop-1440x900.png`, `desktop-1440x900-fold.png`, `desktop-1366x768.png`, `tablet-768x1024.png`, `mobile-390x844.png`, `mobile-360x800.png`, `mobile-320x640.png`, `resume-1440x900.png`)
- Final captures: `audit-artifacts/paim-refinement/final/` (`desktop-1440x900.png`, `desktop-1440x900-fold.png`, `desktop-1366x768.png`, `tablet-768x1024.png`, `mobile-390x844.png`, `mobile-360x800.png`, `mobile-320x640.png`, `mobile-menu-390x844.png`, `resume-1440x900.png`)

# Phase 04.1 — QA and performance

## Build and security

PASS: `npm run lint`, `npx tsc --noEmit`, `npm run build`, `npm audit --audit-level=low`, and `npm audit --omit=dev --audit-level=low` (both audits: 0 vulnerabilities). The final build includes `/`, `/library`, `/about`, `/projects/paimland`, and `/projects/metropolis`; an unknown private slug returned 404.

## Browser regression

PASS: direct project routes, refresh, Back/Forward, desktop focus, mobile native modal, Library and list fallback, verified PaimLand launch URL, concept without a launch URL, Command Palette keyboard search/navigation, settings persistence, boot Skip/refresh behavior, reduced-motion bypass, and Full/Balanced/Eco states. At 360px the focus modal held Tab and Shift+Tab, made the workspace inert, closed with Escape, and returned focus to the source node. Public source, built files, and sampled HTML/robots responses contained no private registry data. Responsive checks found no horizontal overflow at 1440×900, 1366×768, 768×1024, 390×844, 360×800, 320×640, and 844×390.

Sampled WCAG contrast ratios: Frost White on Deep Space 17.74:1; muted text on Deep Space 11.60:1; muted text on a representative lighter panel `#1B2B49` 8.45:1; Ice Blue on Deep Space 11.21:1. These token samples do not replace a complete automated accessibility audit.

## Production performance

Local 1440×900 production browser, cold cache then warm reload, same Resource Timing and PerformanceObserver method as Phase 04: 22 cold requests; 153,476 B encoded JavaScript (Phase 04: 154,550 B); 200,057 B cold total transfer (Phase 04: 199,708 B); 300 B warm total transfer (Phase 04: 6,002 B); 5,702 B image transfer; local FCP 76 ms and LCP 76 ms (Phase 04: 72 ms each); CLS 0. CDP snapshot: ScriptDuration 0.01491 s, TaskDuration 0.072176 s, JS heap used 5,977,312 B. Measurements are local run samples, not field data. The ≤200 KB compressed JS and ≤1 MB initial resource budgets pass. Lighthouse score, field INP, total CPU use, and process RAM: **NOT MEASURED**.

## Evidence

Local screenshots: `audit-artifacts/phase-04.1/home-final-desktop-1440.png`, `home-tablet-768.png`, `home-final-mobile-360.png`, `home-final-narrow-320.png`, `focus-desktop-1440.png`, `focus-mobile-360.png`, `library-desktop-1440.png`, `library-mobile-360.png`, `about-desktop-1440.png`, `settings-desktop-1440.png`, `palette-final-desktop-1440.png`, and `boot-desktop-1440.png`. Screenshots were opened and inspected; the final palette and 320px images were recaptured after responsive fixes.

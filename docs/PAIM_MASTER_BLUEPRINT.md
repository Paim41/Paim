# PAIM master blueprint

Status: active, owner approved 2026-12-11. Supersedes PAIM OS blueprints and phase plans. Historical documents are retained as history only.

PAIM is a premium, English-only personal project hub for paim.my. It links visitors to public work and gives a limited, generic view of private builds. It is not an operating system or administration interface.

## Routes and content

- `/`: header, mascot hero, Featured Projects Bento grid, About PAIM, footer.
- `/resume`: provisional page until verified owner resume content arrives. No fabricated details or PDF action.
- Resume links to `/resume`; PaimLand links to verified `https://portfolio.paim.my`.
- Homedroid and Hermad HQ show only names, authorized branding where available, and private access labels. They have no active links.

## Design

The supplied `assets-original/paim-desktop-v2.png` is the primary visual reference. Use Silver Clay and Colourful Bento: pearl and silver background, sculptural forms, rounded tactile surfaces, dark typography, pastel project colours, and asymmetry. Use original chrome PAIM emblem and original human chibi mascot. The original Hermad chrome robot belongs only on the Hermad card. Derive mobile behavior from desktop composition until an approved mobile mockup is supplied.

## Boundaries

Keep the independent lightweight Next.js architecture. Use semantic HTML, responsive CSS, visible focus, reduced motion, and optimized assets. Do not add authentication, databases, owner tools, domain tools, METROPOLIS, heavy 3D, or unverified links. Preserve original master assets. Do not deploy, push, change DNS, modify PaimLand, or alter Lovable.

## Performance and QA

Targets are encoded initial JavaScript under 200 KB, initial transferred resources under 1 MB, LCP at most 2.5 seconds, CLS at most 0.1, and Lighthouse Performance at least 90. Report measured results only. Verify 1440×900, 1366×768, 768×1024, 390×844, 360×800, and 320px width when browser access is available.

# PAIM master blueprint

Status: active, revised 2026-12-12. Final Visual Recovery V2.0 supersedes the prior single-page PAIM structure. PAIM OS and its phase plans remain historical only.

PAIM is an English-only personal project hub for paim.my. The approved desktop V2 mockup is the primary visual reference: Silver Clay × Colourful Bento, original chrome emblem and human chibi mascot, sculptural pearl background, tactile cards, and an asymmetric project grid.

## Public routes

- `/`: shared sticky header, hero, Featured Projects overview, minimal copyright footer.
- `/projects`: the same four project cards, using the shared public-safe registry.
- `/about`: concise approved introduction and original mascot.
- `/resume`: locally available original two-page PDF, open/download actions, and rendered page images. The PDF and images are Git ignored pending public-release approval.

The header links to Home, Projects, and About. The emblem links Home. The Resume card links to `/resume`; PaimLand links to the verified `https://portfolio.paim.my`. Homedroid and Hermad HQ remain non-launchable private cards with generic labels. The footer contains only dynamic-year copyright.

## Boundaries

Keep the independent lightweight Next.js app, Server Components by default, accessible navigation, visible focus, and reduced-motion support. Preserve original masters in `assets-original/`. Do not expose private infrastructure or personal resume details on unrelated pages. Do not add authentication, databases, owner tools, METROPOLIS, PAIM OS features, heavy 3D, or unverified links. No push, deployment, DNS, portfolio, Lovable, or upstream changes without explicit approval.

## Acceptance

Compare rendered desktop, tablet, and mobile pages with the approved visual direction. Verify all four routes, navigation/history, cards, PDF actions, responsive overflow and imagery, keyboard use, lint, types, build, and audits. Performance targets are initial encoded JS under 200 KB, initial transfer under 1 MB, LCP at most 2.5 seconds, CLS at most 0.1, and Lighthouse Performance at least 90; report only measured results. Owner visual acceptance and resume publication approval are outstanding.

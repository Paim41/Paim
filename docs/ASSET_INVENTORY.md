# PAIM asset inventory

Checked 2026-12-11 in `assets-original/` and the supplied desktop image. Original masters remain untouched and Git ignored.

| Asset | Status | Use |
|---|---|
| `paim-brand-logo.png` (2172×724) | PRESENT | Chrome emblem; optimized `app/public/brand/paim-brand-logo.webp` (31,096 B) and favicon derivative |
| `paim-mascot.png` (1086×1448) | PRESENT | Human hero mascot; optimized `app/public/brand/paim-mascot.webp` (58,782 B) |
| `paim-desktop-v2.png` (1586×992) | PRESENT | Primary visual reference, not served as page background |
| `hermad-mascot-3d.png` | PRESENT | Existing optimized Hermad-only robot derivative |
| `hermad-app-icon.png`, `hermad-mascot-centered.png` | PRESENT | Original assets retained; existing web derivatives are unused by active page |
| `Homedroid-Custom-Icon.png` | MISSING | Neutral temporary placeholder shown. Suggested transparent PNG/WebP, 512×512, placed at `app/public/brand/homedroid-icon.webp` |
| Approved PaimLand illustration | MISSING | Illustration area reserved. Suggested transparent WebP/PNG, roughly 700×700, placed at `app/public/projects/paimland-art.webp`; do not infer an official logo |
| `paim-mobile-v1.png` | MISSING | Desktop composition used to derive mobile layout. Supply reference as `assets-original/paim-mobile-v1.png` |
| Verified resume file/content | MISSING | Provisional `/resume` page; supply approved text or PDF separately |

The original Hermad robot is not used as the PAIM mascot. No missing image was silently replaced with generated artwork.

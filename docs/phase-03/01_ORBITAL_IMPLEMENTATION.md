# Phase 03 orbital implementation

Implemented 2026-12-11, local only. The Phase 02 Spatial Glass tokens, boot, EN/MS switch, appearance presets, and reduced-motion support remain. The central preview became a CSS/SVG orbit with a PAIM OS hub and keyboard-operable project buttons. Geometry derives from the public project array length; rings and spokes are decorative, while buttons retain stable DOM hit targets. A list toggle provides a spatial fallback. Focus Mode is a desktop side panel and a compact mobile bottom sheet.

The public client registry contains only PaimLand and the METROPOLIS public concept. PaimLand launches the verified `https://portfolio.paim.my`; METROPOLIS clearly has no launch. The two private planned projects are documented in the planning materials only and are absent from the public application. No other project from the reference repository was copied. Unknown project slugs return the Next.js not-found route.

Routes `/projects/paimland` and `/projects/metropolis` are statically generated; the URL is the selected state. Home `/` is the unfocused orbit. Browser history and direct refresh therefore preserve selection. The close button and Escape return to `/`.

Owner-authorized Hermad masters were proportionally resized into small transparent derivatives for header/hub, favicon, boot, and About. Masters stayed outside `app/public`; hashes and derivatives are in `../phase-01/03_ASSET_INVENTORY.md`.

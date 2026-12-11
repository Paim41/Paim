# PAIM design system

Status: active (refined 2026-12-11). Earlier Spatial Glass and PAIM OS specs are superseded. Primary reference: `assets-original/paim-desktop-v2.png`.

## Visual direction

Silver Clay × Colourful Bento. Pearl and silver atmospheric canvas (`#EFF0F7` to `#DFE2EE`), layered inline SVG sculptural waves that frame the suited human chibi mascot, rounded tactile clay surfaces with white rim highlights and soft cool-slate drop shadows, and asymmetric colourful Bento cards for featured projects.

## Tokens

| Role | Value |
|---|---|
| Pearl | `#F2F3FA` |
| Soft silver | `#E5E7F1` |
| Graphite ink | `#1E202B` |
| Soft slate ink | `#5F6372` |
| Resume blue | `#D2E2FC` (`#B6CCFC`–`#EEF3FF`) |
| PaimLand lilac | `#EADCF6` (`#D1B7EE`–`#FCF1FB`) |
| Homedroid sand | `#EBE1DC` (`#FAF5F2`–`#E2D5CE`) |
| Hermad silver-lavender | `#DBDCF1` (`#F5F5FC`–`#CCCEE8`) |
| Focus ring | `#2F3E78` (3px solid, 4px offset) |

## Typography and controls

- Zero-transfer system sans stack (`system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`) for crisp geometric rendering at 0 KB font transfer.
- Tight heavy headings (`800` weight, `-0.045em` letter-spacing in hero and large cards) paired with readable body text and quiet private/footer metadata.
- Clay pill buttons (`border-radius: 999px`) with minimum 44px touch targets, crisp inline SVG icons (globe, padlock, arrow, external square-arrow), subtle hover lift, and `prefers-reduced-motion: reduce` support.
- Mobile menu (`MobileNav.tsx`) provides `aria-expanded`, `Escape` dismissal with focus restoration, outside-click dismissal, and automatic closing on anchor click.

## Layout & responsive composition

- **Desktop (`> 1120px`)**: Rounded pill header with chrome PAIM emblem + hairline divider + `Home`/`Projects`/`About` pills; two-column hero with left copy and right human chibi mascot emerging behind opaque pearl-silver SVG waves; 3-column asymmetric Bento grid (large Resume & PaimLand cards spanning 2 rows, stacked private Homedroid & Hermad HQ cards); unified bottom clay capsule combining `About PAIM` and the `PAIM` footer.
- **Tablet (`<= 1120px` / `<= 860px`)**: Two-column Bento grid (Resume + PaimLand on row 1, Homedroid + Hermad HQ on row 2); bottom capsule stacks About above the footer.
- **Mobile (`<= 700px` down to `320px`)**: Hamburger menu replaces desktop links; hero stacks copy naturally above the centered mascot + wave stage; Bento cards stack vertically (`Resume`, `PaimLand`, `Homedroid`, `Hermad HQ`) with clear text/illustration separation and natural vertical scrolling.

## Pending art

PaimLand's illustration area renders a reserved clay pedestal + `Artwork pending` label. Homedroid renders a temporary neutral architectural clay house icon + `Icon pending` label. Resume uses CSS document relief. Replace placeholders only with owner-approved assets.

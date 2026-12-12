# PAIM design system

Status: active, revised 2026-12-12. Prior Spatial Glass and single-page footer rules are superseded. Primary reference: `assets-original/paim-desktop-v2.png`.

## Visual language

Silver Clay × Colourful Bento uses a pearl/silver atmospheric canvas, supplied sculptural hero background, white rim highlights, soft cool-slate shadows, tactile rounded surfaces, and pastel project cards. Preserve the chrome PAIM emblem and suited human chibi; Hermad's original chrome robot appears only on its own card.

| Role | Colour |
|---|---|
| Pearl / soft silver | `#F2F3FA` / `#E5E7F1` |
| Graphite / slate ink | `#1E202B` / `#5F6372` |
| Resume blue | `#D2E2FC` |
| PaimLand lilac | `#EADCF6` |
| Homedroid sand | `#EBE1DC` |
| Hermad lavender silver | `#DBDCF1` |
| Focus ring | `#2F3E78` |

## Typography

The zero-download stack is `"Segoe UI Variable", "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, Arial, sans-serif`. Segoe UI Variable gives readable body copy on Windows; system fallbacks avoid an external font request and layout shift. Display titles retain strong weight with tighter tracking; paragraphs use regular weight and 1.55 line height. Buttons and navigation use semibold emphasis.

## Composition and interaction

- Shared sticky floating pill header with route-based active state; mobile menu supports click, Escape, outside click, and focus restoration.
- Desktop Home has a two-column hero and a three-column asymmetric grid: large Resume and PaimLand cards, with Homedroid above Hermad HQ in the third column. Tablet uses two columns; mobile stacks four cards.
- Resume, PaimLand, and Homedroid artwork sit within cards with independent dimensions, visible breathing room, and subtle shadows. PAIM and Hermad mascots remain grounded.
- About lives only at `/about`. The shared footer is compact copyright only. The Resume viewer uses the same palette and header.
- Buttons have visible focus and touch sizing; motion is disabled under `prefers-reduced-motion: reduce`.

The mobile composition is derived from the approved desktop design; no bespoke mobile mockup has been supplied.

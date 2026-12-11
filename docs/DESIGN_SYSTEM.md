# PAIM OS Spatial Glass foundation

Phase 02 design direction: a calm personal headquarters preview for desktop and mobile. Design read: **ENERGY 2 / RHYTHM 2 / MOTION 1**. The welcome heading is the focal point; concentric lines in the workspace canvas are a static cue for future orbital navigation, not interactive project nodes. The canvas and portfolio card use glass for separate information and action roles. The settings surface appears only when opened.

## Tokens

CSS variables in `app/src/app/globals.css` are the source of truth. Deep Space `#080D1C`; Midnight Blue `#17243C`; Orbital Indigo `#667EEA`; Ice Blue `#A4C8F5`; Soft Violet `#C4B5FD`; Frost White `#F2F5FC`; muted text `#BDC9DF`. Indigo and violet stay in low-opacity ambient lighting; Ice Blue marks the primary action and focus. Typography uses Segoe UI Variable Display / Segoe UI / system UI, with a large compact heading and shorter supporting lines. Spacing steps are 8, 16, 24, 32, and 48px; panel radius 32px; control radius about 14px. Borders are thin Frost White at 22% opacity. The base glass blur is 10px. The open Settings surface is opaque for readability, leaving two glass surfaces in the workspace.

`GlassPanel`, `BrandLogo`, and `SpatialBackground` are small reusable pieces. `WorkspaceShell` owns English-only navigation, appearance presets, and the orbital layout. `BootScreen` is the one-time introduction. CSS supplies visual states and responsive behavior; no animation or UI package was added. The only project action is the verified PaimLand portfolio link.

## Appearance and motion

Full: 18px blur, stronger ambient field and 240ms transitions. Balanced: 10px blur and 180ms transitions. Eco: opaque panel surface, 0px blur, minimal ambient field and 0ms transitions. The selected preset is stored locally; the document `lang` attribute is English. `prefers-reduced-motion: reduce` overrides transitions/animations and bypasses the boot overlay regardless of preset. There are no loops, polling, video, 3D rendering, or audio.

Phase 03 owner authorization replaced the temporary favicon with a proportionally resized Hermad app icon and added optimized Hermad derivatives for the boot and About. The masters remain outside the distributable app. Phase 04 keeps the orbit as the homepage and adds restrained Library and About panels plus a search dialog using the same tokens. Missing project logos use visibly temporary text marks.

Phase 04.1 refines this into an immersive, frameless orbital workspace with compact floating navigation, a single project ledger, and a tighter grouped command palette. A dedicated mobile node grid replaces desktop orbit positioning on small screens. The English-only copy is centralized in `app/src/dictionaries/ui.ts`; public project descriptions are English-only. The architecture remains lightweight CSS/SVG with no new UI or animation dependency.

## Accessibility and responsive rules

Native buttons/anchors, visible focus outlines, pressed states for presets, an expanded state for Settings, Escape-to-close, and a focused Skip button support keyboard use. Phase 04 uses a native mobile modal dialog for project focus; background is inert and Tab/Shift+Tab stay in the sheet. The command palette also uses a native modal with focus cycling. The header and panels stack below 900px and tighten at 520px. Colour samples: Frost White on Midnight Blue **14.21:1**, muted text on Midnight Blue **9.29:1**, muted text on a lighter sampled panel **6.94:1**, and Deep Space on Ice Blue **11.21:1**. A complete automated accessibility audit remains future work.

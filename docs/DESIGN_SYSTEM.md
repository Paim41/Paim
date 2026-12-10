# PAIM OS Spatial Glass foundation

Phase 02 design direction: a calm personal headquarters preview for desktop and mobile. Design read: **ENERGY 2 / RHYTHM 2 / MOTION 1**. The welcome heading is the focal point; concentric lines in the workspace canvas are a static cue for future orbital navigation, not interactive project nodes. The canvas and portfolio card use glass for separate information and action roles. The settings surface appears only when opened.

## Tokens

CSS variables in `app/src/app/globals.css` are the source of truth. Deep Space `#080D1C`; Midnight Blue `#17243C`; Orbital Indigo `#667EEA`; Ice Blue `#A4C8F5`; Soft Violet `#C4B5FD`; Frost White `#F2F5FC`; muted text `#BDC9DF`. Indigo and violet stay in low-opacity ambient lighting; Ice Blue marks the primary action and focus. Typography uses Segoe UI Variable Display / Segoe UI / system UI, with a large compact heading and shorter supporting lines. Spacing steps are 8, 16, 24, 32, and 48px; panel radius 32px; control radius about 14px. Borders are thin Frost White at 22% opacity. The base glass blur is 10px. The open Settings surface is opaque for readability, leaving two glass surfaces in the workspace.

`GlassPanel`, `BrandLogo`, and `SpatialBackground` are small reusable pieces. `WorkspaceShell` owns bilingual controls, appearance presets, and the preview layout. `BootScreen` is the one-time introduction. CSS supplies visual states and responsive behavior; no animation or UI package was added. The only project action is the verified PaimLand portfolio link.

## Appearance and motion

Full: 18px blur, stronger ambient field and 240ms transitions. Balanced: 10px blur and 180ms transitions. Eco: opaque panel surface, 0px blur, minimal ambient field and 0ms transitions. The selected preset and EN/MS language are stored locally; the document `lang` attribute follows the selection. `prefers-reduced-motion: reduce` overrides transitions/animations and bypasses the boot overlay regardless of preset. There are no loops, polling, video, 3D rendering, or audio.

The temporary text favicon and wordmark are intentional placeholders while Hermad usage permission is unconfirmed. They are not replacements for the original brand assets. No original image is included in the distributable app.

## Accessibility and responsive rules

Native buttons/anchor, visible focus outlines, pressed states for language/presets, an expanded state for Settings, Escape-to-close, and a focused Skip button support keyboard use. The boot dialog marks the underlying workspace inert after hydration. The header and panels stack below 900px and tighten at 520px; the five target viewports were checked for overflow. Colour samples: Frost White on Midnight Blue **14.21:1**, muted text on Midnight Blue **9.29:1**, muted text on a lighter sampled panel **6.94:1**, and Deep Space on Ice Blue **11.21:1**. These pairs exceed WCAG AA text thresholds; a complete automated accessibility audit remains future work.

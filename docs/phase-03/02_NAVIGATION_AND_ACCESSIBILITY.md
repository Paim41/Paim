# Navigation and accessibility

- Orbit nodes are native `<button>` elements with accessible names including project status and `aria-pressed` for selection. SVG guides are hidden from assistive technology.
- The view toggle exposes `aria-pressed`; the list view uses the same buttons and ordering.
- The focus panel has an explicit close button, Escape handling, and focus moved to close on selection. Returning to home restores focus to the selected node. Direct links start with no prior focus target.
- Launch is a native link only where a verified URL exists. The concept shows a clear unavailable message.
- EN/MS changes project labels, descriptions, status, controls, and availability. Language choice and appearance choice persist locally.
- Mobile focus uses a bottom sheet with safe-area spacing. The orbit and list remain keyboard operable. Reduced-motion and Eco continue to suppress decorative animation.
- Design tokens retain high-contrast text on dark surfaces and a visible focus outline. See QA report for measured contrast and viewport checks.

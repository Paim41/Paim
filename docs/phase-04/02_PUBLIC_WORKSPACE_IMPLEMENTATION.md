# Phase 04 public workspace implementation

Implemented locally on the independent Next.js foundation. The orbit remains the homepage. A shared header links Universe, Project Library, and About; Settings and the visible search trigger remain available throughout. The Library uses the same public registry as the orbit and Focus Mode. Its two cards show bilingual descriptions, true lifecycle states, text placeholders where approved project logos are unavailable, validated detail routes, and a launch link only for the existing portfolio. METROPOLIS remains a concept without a URL.

The lightweight Command Palette loads on demand, opens from the header or Ctrl/Cmd+K, and searches only public page actions and the two public project records. It matches English and Malay terms, supports arrows, Enter, Escape, empty results, a focus cycle, and focus return. About describes the personal digital headquarters, approved Hermad identity, Phase 04 public version, independent Next.js/React/CSS implementation, and accurate BymanOS attribution.

EN/MS copy lives in `app/src/dictionaries/ui.ts`; bilingual project descriptions and keywords live with the only public project records in `projects.ts`. Language and appearance persist in local storage and are restored after hydration. Static metadata uses English fallback and client titles follow the saved language. `/robots.txt` lists no private paths. A sitemap was deferred because the intended production domain is not deployed or verified for this app. Not-found, loading, and error views provide localized messages.

No owner route, authentication, database, cloud service, project mutation, deployment, DNS change, portfolio edit, or upstream source edit was introduced.

# Component reuse matrix

All paths are relative to `upstream/bymanOS`. MIT source notice must be preserved for any substantial copied code. No components were copied during this audit. REFERENCE means learn from behavior, then implement independently; REBUILD means the capability is needed but upstream code is unsuitable.

| Component / source path | Purpose and dependencies | Coupling / PAIM relevance | Action and reason |
|---|---|---|---|
| `src/components/ResponsiveLayout.tsx` | breakpoint switch; React, Tailwind | renders both full trees; responsive idea relevant | REFERENCE; avoid duplicate hydration |
| `src/components/shared/GlassCard.tsx` | translucent panel; `cn`, Tailwind | low coupling; styling relevant | REBUILD; tiny CSS surface, no copying benefit |
| `src/components/shared/SpotlightSearch.tsx` | search overlay; Motion, registry, icons | high coupling; command palette relevant | REFERENCE; rebuild semantic dialog, keyboard flow, data model |
| `src/data/appRegistry.ts` | app catalog; Lucide names, Mac window fields | high coupling; project registry relevant | REBUILD; define four-project public-safe schema |
| `src/components/shared/BootScreen.tsx` | animated progress; Motion, next/image | low code coupling; boot concept relevant | REBUILD; 2.8s simulated delay and no skip/reduced-motion |
| `src/components/shared/Wallpaper.tsx` | full-screen image; next/image, upstream data | medium coupling; background relevant | REFERENCE; asset rights unknown; use approved lightweight artwork |
| `src/lib/utils.ts` | class merger; clsx, tailwind-merge | low coupling; optional utility | REFERENCE; only add dependency if needed |
| `src/lib/iconResolver.tsx` | Lucide name map | coupled to generic icons; original logos required | EXCLUDE |
| `src/components/shared/appComponents.tsx` | eager app-to-view maps | high coupling to personal apps | EXCLUDE |
| `src/app/[[...slug]]/page.tsx` | deep-link initialization; Next App Router | tied to upstream registry and dual UI | REFERENCE; use explicit future routes and URL state |
| `src/components/desktop/DesktopView.tsx` | desktop shell; Motion, dock, windows, registry | very high Mac coupling | EXCLUDE |
| `src/components/desktop/MacWindow.tsx` | draggable window; Motion, Lucide | Mac behavior conflicts with orbit | EXCLUDE |
| `src/components/desktop/Dock.tsx` | magnifying dock; Motion, registry | Mac behavior conflicts with orbit | EXCLUDE |
| `src/components/desktop/MenuBar.tsx` | system bar/clock; Lucide | one-second polling, Mac styling | EXCLUDE |
| `src/components/mobile/MobileView.tsx` | iOS home/apps; Motion, maps, registry | high coupling; mobile sheets concept relevant | REFERENCE; build responsive sheet/full-screen details |
| `src/components/mobile/StatusBar.tsx` | faux phone status/Island; Motion | device simulation irrelevant | EXCLUDE |
| `src/components/desktop/windows/*`, `src/components/mobile/sections/*` | author's personal app contents; Markdown, Motion, images | personal data, music/photos/terminal unrelated | EXCLUDE |
| `src/data/portfolio.ts`, `src/data/{profile,projects,playlist,photos,notes,skills,experience,socialApps}.ts` | upstream personal content and remote media | no PAIM data relevance | EXCLUDE |

For any future copied source, review its transitive imports and preserve MIT notice in `THIRD_PARTY_NOTICES.md`. Current recommendation copies none.

# PAIM OS application

Phase 02 contains an independent Next.js App Router app with a Spatial Glass visual foundation, bilingual preview, appearance presets, and a short first-visit introduction. It has no owner workspace, authentication, database, orbital navigation, or published original assets.

## Local development

Requires Node.js 20.9 or newer and npm. From this directory:

```powershell
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open `http://127.0.0.1:3000`. Run `npm run lint`, `npx tsc --noEmit`, and `npm run build` before proposing a later phase.

Routes and public/private data separation for future phases are specified in [`../docs/ARCHITECTURE.md`](../docs/ARCHITECTURE.md). Design tokens and component decisions are in [`../docs/DESIGN_SYSTEM.md`](../docs/DESIGN_SYSTEM.md). Do not place private project metadata in this application until server authorization and database policies are implemented.

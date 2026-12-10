# PAIM OS application

Phase 01 contains an independent Next.js App Router scaffold and a temporary development landing page. It has no owner workspace, authentication, database, orbital interface, or published original assets.

## Local development

Requires Node.js 20.9 or newer and npm. From this directory:

```powershell
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open `http://127.0.0.1:3000`. Run `npm run lint`, `npx tsc --noEmit`, and `npm run build` before proposing a later phase.

Routes and public/private data separation for future phases are specified in [`../docs/ARCHITECTURE.md`](../docs/ARCHITECTURE.md). Do not place private project metadata in this application until server authorization and database policies are implemented.

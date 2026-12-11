# PAIM application

Independent Next.js App Router implementation of PAIM, a personal project hub. The approved desktop V2 reference and current requirements are documented in `../docs/PAIM_MASTER_BLUEPRINT.md` and `../docs/DESIGN_SYSTEM.md`.

## Local preview

Requires Node.js 20.9 or newer and npm. From this directory:

```powershell
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open `http://127.0.0.1:3000`. Public routes are `/` and provisional `/resume`. Run `npm run lint`, `npx tsc --noEmit`, and `npm run build` before handover. The original master assets remain outside the public app.

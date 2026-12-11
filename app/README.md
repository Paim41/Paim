# PAIM OS application

Phase 04.1 contains an independent Next.js App Router app with the refined Spatial Glass foundation, public project orbit, URL-backed Focus Mode, Project Library, About page, local Command Palette, English-only interface, appearance presets, and a short first-visit introduction. It has no authentication, database, or cloud integration. Original Hermad masters remain outside the public app; only owner-authorized optimized derivatives are served.

## Local development

Requires Node.js 20.9 or newer and npm. From this directory:

```powershell
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open `http://127.0.0.1:3000`. Run `npm run lint`, `npx tsc --noEmit`, and `npm run build` before proposing a later phase.

Public routes are `/`, `/library`, `/about`, `/projects/paimland`, and `/projects/metropolis`. Project data and availability live in `src/dictionaries/projects.ts`; private project metadata must remain outside this public application. See [`../docs/phase-04/`](../docs/phase-04/) for implementation and QA, and [`../docs/DESIGN_SYSTEM.md`](../docs/DESIGN_SYSTEM.md) for visual tokens.

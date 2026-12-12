# PAIM application

Independent Next.js App Router implementation of PAIM, a personal project hub. The approved desktop V2 reference and current requirements are documented in `../docs/PAIM_MASTER_BLUEPRINT.md` and `../docs/DESIGN_SYSTEM.md`.

## Local preview

Requires Node.js 20.9 or newer and npm. From this directory:

```powershell
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open `http://127.0.0.1:3000`. Public routes are `/`, `/projects`, `/about`, and `/resume`. Run `npm run lint`, `npx tsc --noEmit`, and `npm run build` before handover. The original master assets remain outside the public app.

The verified two-page resume PDF and rendered page images are available locally under `public/resume/`, which is Git ignored pending explicit public-release approval. A code-only checkout displays an honest fallback on `/resume`. To reproduce the full local viewer, supply the approved `fahim_resume.pdf`, `page-1.webp`, and `page-2.webp` in that folder before building.

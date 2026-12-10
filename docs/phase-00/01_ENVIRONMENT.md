# Environment and provenance

Audit date: 2026-12-11 (Asia/Kuala_Lumpur). Workspace: `C:\Users\fahim\Projects\paim-os`, initially containing only `assets-original/`; writable and separate from the existing portfolio. Windows NT 10.0.26300.0. Git 2.54.0.windows.1; Node v24.16.0; npm 11.13.0. [Next.js 16 requires Node 20.9+ and supports Windows](https://nextjs.org/docs/app/getting-started/installation).

Upstream: `https://github.com/byma4n/bymanOS`, cloned at `upstream/bymanOS`; origin verified. Branch `main`; commit `56747fac5473fb0d3f10051f9142287a8837a931`; commit date `2026-08-06T14:30:18+07:00`. No upstream source edits made. The repository's `AGENTS.md` asks future code authors to inspect installed Next.js docs; no upstream code was authored in this phase. No nested `AGENTS.md` appeared in the tracked file inventory.

Commands: `git clone`; `npm ci --ignore-scripts --no-audit --no-fund`; `npm run lint`; `npx tsc --noEmit`; `npm run build`; `npm audit --json`; `npm run start -- --hostname 127.0.0.1 --port 3000`. Network access for Git/npm required an approved sandbox escalation. No system-wide tools were installed. The production server was bound to loopback for testing.

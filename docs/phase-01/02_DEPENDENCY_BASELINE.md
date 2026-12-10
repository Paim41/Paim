# Dependency and security baseline

Official scaffold selected on 2026-12-11. The npm registry `latest` tag for `next` and `create-next-app` was 16.5.1; no canary/beta/preview was selected. [Next.js documentation](https://nextjs.org/docs/app/getting-started/installation) requires Node 20.9+ and supports Windows; installed Node was v24.16.0, npm 11.13.0. Lockfile version: 3. No BymanOS manifest or lockfile was reused.

| Group | Package | Exact installed version |
|---|---|---:|
| Production | `next` | 16.5.1 |
| Production | `react`, `react-dom` | 19.3.1 each |
| Development | `@tailwindcss/turbopack`, `tailwindcss` | 4.3.3 each |
| Development | `eslint`, `eslint-config-next` | 10.16.0, 16.5.1 |
| Development | `typescript` | 5.9.3 |
| Development types | `@types/node`, `@types/react`, `@types/react-dom` | 20.19.43, 19.3.3, 19.3.0 |

The manifest has only framework, React, Tailwind, lint, TypeScript, and type packages. No animation, UI kit, chart, 3D, database, or auth package was added. Project scripts are `dev`, `build`, `start`, and `lint`; no project lifecycle hook is defined. Install used `--ignore-scripts`. Scaffold `cacheComponents` and `partialPrefetching` options were removed because Phase 01 does not need them. Tailwind's official scaffold Turbopack loader remains.

`npm audit --json`: **0 critical, 0 high, 0 moderate, 0 low** findings across the new lockfile. `npm audit --omit=dev --json`: **0** production findings. This is an advisory snapshot, not a guarantee of future security; rerun before deployment. Peer-resolution override warnings appeared during installation but did not produce an audit finding or failed dependency tree (`npm ls --depth=0` passed). `.env.example` contains no secrets. No cloud keys or private infrastructure metadata appear in the initial app.

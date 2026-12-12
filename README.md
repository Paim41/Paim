<div align="center">

<img src="app/public/brand/paim-brand-logo.webp" alt="PAIM chrome brand emblem" width="220">

# PAIM

**One place for what I build.**

A personal project hub for my work, ideas, and creations — bringing public projects and a limited glimpse of private builds together through a Silver Clay × Colourful Bento interface.

[![Next.js](https://img.shields.io/badge/Next.js-16.5.1-1E202B?style=flat-square&logo=nextdotjs&logoColor=white)](#technology-stack)
[![React](https://img.shields.io/badge/React-19.3.1-5F6372?style=flat-square&logo=react&logoColor=white)](#technology-stack)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-64749A?style=flat-square&logo=typescript&logoColor=white)](#technology-stack)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.3-7985A4?style=flat-square)](#technology-stack)
[![Design](https://img.shields.io/badge/Design-Silver_Clay-E5E7F1?style=flat-square&labelColor=303944)](#interface--design)
[![Routes](https://img.shields.io/badge/Public_routes-4-5F6372?style=flat-square)](#pages--navigation)

**[Explore Projects](#featured-projects) · [Design](#interface--design) · [Quick Start](#quick-start) · [Documentation](#documentation)**

<img src="app/public/brand/paim-mascot.webp" alt="PAIM's suited human chibi mascot" width="175">

*Designed by Paim.*

</div>

---

## Overview

**PAIM** is an English-only personal project hub designed for `paim.my`. It connects my public work, experiments, creative projects, and selected private project identities in one lightweight website.

The current implementation is an independent Next.js App Router application located in `app/`. It replaces the earlier PAIM OS workspace and orbital navigation concepts with a focused, four-page public website. Historical design experiments remain documented under `docs/`, but are not features of the current application.

PAIM is a project showcase, not a remote administration dashboard. It does not require a backend, database, account system, or private infrastructure connection.

## Highlights

- **Silver Clay × Colourful Bento** — a sculptural pearl-silver background, tactile cards, pastel surfaces, and a responsive asymmetric project grid.
- **Original PAIM identity** — a chrome brand emblem and human chibi mascot in a black suit, distinct from the Hermad robot identity.
- **Shared project registry** — Home and Projects render the same four project entries and reusable GitHub discovery card.
- **Public and private presentation** — public entries provide approved destinations; private entries display their names, artwork, and generic access labels without launch links.
- **GitHub discovery** — a dedicated full-width card directs visitors to the owner's repositories.
- **Responsive navigation** — sticky header, route-aware navigation, and an accessible mobile menu with Escape and outside-click handling.
- **Lightweight implementation** — optimized local images, system fonts, server-first rendering, and CSS-driven visual effects without a WebGL or 3D runtime.
- **Optional document viewer** — a Resume route supports approved local document assets and a fallback when they are unavailable.

## Featured projects

| Project | Presentation | Destination |
| --- | --- | --- |
| <img src="app/public/brand/resume-clay.webp" width="48" alt="Resume artwork"> **Resume** | Public route; optional document viewer | `/resume` |
| <img src="app/public/projects/paimland-icon.png" width="48" alt="PaimLand icon"> **PaimLand** | Interactive portfolio world | [portfolio.paim.my](https://portfolio.paim.my) |
| <img src="app/public/brand/homedroid-icon.webp" width="48" alt="Homedroid icon"> **Homedroid** | Private access card | No launch link |
| <img src="app/public/brand/hermad-mascot-3d.webp" width="48" alt="Hermad robot"> **Hermad HQ** | Private access card | No launch link |

These labels describe access through the PAIM interface, not the visibility of any separate GitHub repository. The private cards are informational and do not expose private service addresses or provide authentication.

<div align="center">

<img src="app/public/brand/github-clay.webp" alt="Silver clay GitHub artwork" width="115">

**More Projects on GitHub**

Explore personal projects, prototypes, and experiments beyond the featured grid.

[View GitHub repositories](https://github.com/Paim41?tab=repositories)

</div>

## Pages & navigation

| Route | Purpose |
| --- | --- |
| `/` | Main hero, featured projects, and GitHub discovery card |
| `/projects` | Dedicated project showcase with the shared cards and GitHub discovery card |
| `/about` | A concise introduction to Paim and the purpose of the hub |
| `/resume` | Optional two-page document viewer with an unavailable-document fallback |

The main navigation contains Home, Projects, and About. The brand emblem returns to Home, while the Resume card opens its dedicated route. External project and GitHub links open in a new tab with `noopener noreferrer`.

The app also includes dedicated loading, error, and not-found states, route metadata, a favicon, and a `robots.txt` route.

## Interface & design

The visual direction is **Silver Clay × Colourful Bento**, combining a neutral atmospheric canvas with individually coloured project cards and original brand artwork.

<div align="center">

![Pearl](https://img.shields.io/badge/Pearl-F2F3FA-F2F3FA?style=flat-square&labelColor=303944)
![Silver](https://img.shields.io/badge/Silver-E5E7F1-E5E7F1?style=flat-square&labelColor=303944)
![Graphite](https://img.shields.io/badge/Graphite-1E202B-1E202B?style=flat-square&labelColor=303944)
![Resume Blue](https://img.shields.io/badge/Blue-D2E2FC-D2E2FC?style=flat-square&labelColor=303944)
![Lilac](https://img.shields.io/badge/Lilac-EADCF6-EADCF6?style=flat-square&labelColor=303944)
![Sand](https://img.shields.io/badge/Sand-EBE1DC-EBE1DC?style=flat-square&labelColor=303944)
![Lavender](https://img.shields.io/badge/Lavender-DBDCF1-DBDCF1?style=flat-square&labelColor=303944)

</div>

| Design element | Implementation |
| --- | --- |
| Layout | Two-column desktop hero and asymmetric three-column Bento grid; responsive tablet and mobile layouts |
| Typography | Segoe UI Variable, Segoe UI, and system font fallbacks; no external font download |
| Brand | Chrome PAIM emblem, suited human mascot, optimized WebP artwork |
| Project cards | Blue, lilac, sand, and lavender-silver surfaces with dedicated illustrations |
| Navigation | Floating sticky pill header, route state, mobile menu, visible focus |
| Motion | CSS transitions with `prefers-reduced-motion` handling |

The original Hermad chrome robot remains associated with Hermad HQ rather than replacing the human PAIM mascot. See the [design system](docs/DESIGN_SYSTEM.md) and [asset inventory](docs/ASSET_INVENTORY.md) for the original visual specifications.

The artwork above is included in the source tree. Full website screenshots are not bundled in this source snapshot; the local visual QA records are documented separately.

## Technology stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16.5.1 — App Router |
| UI | React and React DOM 19.3.1 |
| Language | TypeScript 5.x |
| Styling | CSS and Tailwind CSS 4.3.3 |
| Build tooling | Next.js / Turbopack with `@tailwindcss/turbopack` |
| Images | Next.js Image, local WebP and PNG assets |
| Icons | Inline SVG and supplied brand artwork |
| Navigation | Next.js Link and client-side route state |
| Code quality | ESLint 10 and `eslint-config-next` 16.5.1 |
| Package manager | npm with committed lockfile |
| Runtime | Node.js 20.9 or newer, per the application README |

Versions reflect the supplied `app/package.json`. This site has no application-specific database, authentication provider, AI API, or external font service. Playwright was used in historical local QA, but is not declared as a project dependency or npm test script in this snapshot.

## Architecture

```mermaid
flowchart TD
    A[Next.js App Router] --> H[Home]
    A --> P[Projects]
    A --> B[About]
    A --> R[Resume]
    H --> G[Shared ProjectGrid]
    P --> G
    G --> D[Public-safe project registry]
    G --> E[GitHub discovery card]
    D --> L[Approved public destinations]
    D --> N[Non-launchable private cards]
    R --> C{Approved local PDF present?}
    C -->|Yes| V[Page images and PDF actions]
    C -->|No| F[Unavailable-document fallback]
    A --> S[Shared header, footer and CSS]
    S --> M[Client navigation interactions]
```

The app uses Server Components by default, with client components for navigation interactions and shared UI states. `ProjectGrid` reads a small, typed local registry rather than making an API request. Public artwork is served from `app/public/`.

The Resume route checks for the PDF through the filesystem during rendering; the documented production build generates four static pages. No private project registry or dynamic private route is needed.

## Quick start

### Requirements

- Node.js **20.9 or newer** (documented application minimum).
- npm and Git, or a downloaded repository archive.
- A modern web browser.

### Local development

From the repository root:

```sh
git clone https://github.com/Paim41/Paim.git
cd Paim/app
npm ci
npm run dev -- --hostname 127.0.0.1
```

If the repository has already been extracted, enter its `app/` directory and run the npm commands directly.

Open `http://127.0.0.1:3000` in your browser. No environment variables are required for the current application; `app/.env.example` documents this baseline.

## Verification & production

Run the following from `app/`:

```sh
npm run lint
npx tsc --noEmit
npm run build
npm run start -- --hostname 127.0.0.1
```

| Command | Purpose |
| --- | --- |
| `npm ci` | Install dependencies from the committed lockfile |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Check TypeScript without emitting JavaScript |
| `npm run build` | Generate the production application |
| `npm run start` | Serve the production build |

For a separate dependency review, run `npm audit --audit-level=moderate` and `npm audit --omit=dev --audit-level=moderate`. These checks require access to the npm advisory service. A passing build does not establish accessibility, security, or live deployment status.

## Repository structure

```text
Paim/
├── app/                         # Independent Next.js application
│   ├── public/
│   │   ├── brand/               # Optimized PAIM and project artwork
│   │   └── projects/            # PaimLand icon
│   ├── src/
│   │   ├── app/                 # Routes, metadata and global styles
│   │   │   ├── about/
│   │   │   ├── projects/
│   │   │   └── resume/
│   │   ├── components/          # Header, footer, navigation, grid and states
│   │   └── data/projects.ts     # Shared public-safe registry
│   ├── package.json
│   ├── package-lock.json
│   ├── next.config.ts
│   └── README.md
├── docs/                        # Active design and architecture documentation
│   └── phase-*/                 # Historical development reports
├── .gitignore
└── AGENTS.md
```

The root repository also excludes original asset masters, upstream audit checkouts, unpublished resume assets, local QA captures, dependency directories, build outputs, and local environment files through Git ignore rules.

## Privacy & optional document viewer

PAIM deliberately exposes only public-safe content. Private cards have no destination URLs, and no private service addresses, tokens, or personal documents should be added to the public registry or bundled assets.

A code-only checkout displays a fallback on `/resume`. For a local document-viewer demonstration, the owner may supply an approved two-page sample PDF and matching page images under `app/public/resume/`:

```text
app/public/resume/
├── fahim_resume.pdf
├── page-1.webp
└── page-2.webp
```

These filenames are the existing viewer's expected paths; the files are not included in this source archive. The current availability check tests the PDF only, so both matching page images must also be supplied if the viewer is enabled. Do not publish any actual personal resume, third-party contact information, or derived images without explicit approval. Files in `public/` can be served by the deployed application even if Git ignored locally; build from a clean checkout or remove unapproved assets before deployment.

## Deployment

PAIM is structured as a conventional Next.js application inside the repository. For a compatible hosting platform such as Vercel, the following is a suggested configuration, not a verified deployment record:

| Setting | Value |
| --- | --- |
| Repository | `Paim41/Paim` |
| Root directory | `app` |
| Framework preset | Next.js |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Environment variables | None required by the current application |

The project blueprint identifies `paim.my` as the intended domain. The supplied source does not independently confirm its current live deployment or DNS configuration. Review the public build and document-asset decision before publishing. The existing PaimLand destination is independent of the PAIM deployment.

## Project status

The current source reflects **Final Visual Recovery V2.0**, followed by the GitHub card addition on 12 December 2026. V2.0 is a documented design milestone, separate from the application package version `0.1.0`.

| Item | Status |
| --- | --- |
| Four public routes | Implemented in source |
| Shared project registry and GitHub card | Implemented in source |
| Responsive Silver Clay interface | Implemented in source |
| Private project access labels | Implemented; no launch actions |
| Resume viewer | Implemented; document assets excluded from this checkout |
| ESLint, TypeScript and production build | Passed in the 12 Dec 2026 development log |
| Focused browser QA | Previously reported passing at 1440, 390 and 320 px on Home and Projects |
| Full dependency audit | Last documented current-design audit blocked by npm registry DNS resolution |
| Comprehensive accessibility and performance re-audit | Deferred after the GitHub card addition |
| Production availability | Not independently verified |

The Final Visual Recovery report recorded a local Home sample of 153,347 bytes encoded JavaScript, 404,202 bytes transferred, 27 requests and 420 ms LCP. These are historical local measurements before the GitHub card addition, not current production metrics. Current Lighthouse and CLS results were not measured in that pass.

This README was prepared from a static inspection of the supplied source archive and its documentation. No fresh build, dependency audit, browser test, or deployment was performed for this documentation update.

## Documentation

| Document | Purpose |
| --- | --- |
| [Application README](app/README.md) | Local development and viewer setup |
| [Master blueprint](docs/PAIM_MASTER_BLUEPRINT.md) | Active scope, routes and acceptance criteria |
| [Architecture](docs/ARCHITECTURE.md) | Public site structure and privacy boundary |
| [Design system](docs/DESIGN_SYSTEM.md) | Silver Clay visual direction and UI rules |
| [Asset inventory](docs/ASSET_INVENTORY.md) | Master assets and optimized derivatives |
| [Visual QA](docs/PAIM_VISUAL_QA.md) | Recorded visual and browser checks |
| [Development log](docs/DEVELOPMENT_LOG.md) | Current milestones and historical changes |
| [AI handover](docs/AI_HANDOVER.md) | Implementation notes and outstanding checks |
| [Foundation decision](docs/phase-00/07_FOUNDATION_DECISION.md) | Historical independent-foundation decision |

Older PAIM OS phase reports describe superseded experiments and should not be treated as the current feature specification.

## Designed by Paim

PAIM's personal project hub, Silver Clay × Colourful Bento visual direction, and custom branding are by **Paim**.

[GitHub](https://github.com/Paim41) · [Project repositories](https://github.com/Paim41?tab=repositories) · [Interactive portfolio](https://portfolio.paim.my)

## Licensing & acknowledgement

No repository-level license file is included in the supplied source snapshot. Do not assume that the original PAIM website code or brand artwork is distributed under an open-source license.

The historical foundation audit evaluated [BymanOS](https://github.com/byma4n/bymanOS), but the development log records the decision to use an independent Next.js foundation without copying BymanOS source or assets. BymanOS retains its own MIT license; that license is not a blanket license for PAIM.

Next.js, React, Tailwind CSS, and other dependencies retain their respective licenses. Original project identities and artwork remain credited to their respective creators and maintainers.

---

<div align="center">

**PAIM · One place for what I build.**

*Designed by Paim · Silver Clay × Colourful Bento*

</div>

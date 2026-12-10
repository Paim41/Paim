# PAIM OS V2.0 — Master Blueprint

Status: confirmed product direction; Phase 00 audit, Phase 01 initialization, and Phase 02 Spatial Glass foundation complete. Phase 02 implements a visual preview, not Orbital Navigation or owner features. This document preserves future requirements; it does not claim the full product is implemented.

## Identity and scope

PAIM OS is a bilingual (English/Bahasa Melayu), responsive personal digital headquarters and project manager for `paim.my`. Visual identity: Spatial Glass. Main navigation: Orbital Navigation. Project icons: original logos. Startup: cinematic boot. Hermad mascot: branding only, retaining its original design and colours. Motion: adaptive. Public Mode and a secure Owner Workspace are required. Target stack/deployment: lightweight Next.js on Vercel Hobby, proposed Supabase Free, GitHub Free, existing Exabytes DNS, Windows development with Codex. Target *additional* monthly operating cost: RM0, subject to free-tier eligibility and limits. Existing domain renewal and Codex subscription are outside that target.

Only four initial projects belong in registry, seed data, navigation, and plans:

| Project | Role | Visibility/status | Domain |
|---|---|---|---|
| PaimLand / Portfolio | existing interactive portfolio | public, existing deployment; source and production untouched | `portfolio.paim.my` |
| Hermad HQ | personal AI headquarters | private; do not expose agents, bots, credentials, internal services or local infrastructure | `hermad.paim.my` proposed, connection unverified |
| Homedroid | HomeLab infrastructure | private; do not expose controls, VPN credentials, internal IPs or network services | `home.paim.my` proposed, connection unverified |
| METROPOLIS | living digital twin concept | proposed public showcase, concept | `city.paim.my` proposed, connection unverified |

HUTANG. and bual. are excluded. Do not invent URLs, deployment states, repositories, credentials, logos, or completed features. External projects stay independent; never preload, embed, or launch all sites at once.

## Public experience

Central hub with stable, accessible project nodes around it; Spatial Glass information panels; selected-project Focus Mode; original logos; desktop floating information panels; mobile bottom sheets or full-screen details; accessible project grid/list fallback; keyboard navigation; EN/MS dictionaries; adaptive animation and reduced-motion support. Public workspace includes orbit overview, Project Library/details, command palette, Focus Mode, language settings, About, boot, and public project launching. It is a lightweight spatial universe, not a macOS clone. No real-time 3D, video wallpaper, continuous background polling, or external project preloading.

The cinematic boot must use original Hermad branding, introduce PAIM OS and the orbital workspace, be skippable, avoid unnecessary refresh replay, respect reduced motion, avoid autoplay audio and fake diagnostics, and add at most 1.5 seconds of decorative delay. Hermad belongs only in branding, boot, favicon, and About; no chatbot, animated companion, or floating assistant.

## Owner experience and data

Future Owner Workspace: secure sign-in, dashboard, Project Manager, Domain Manager, publication/visibility and archiving controls, domain verification references, audit logs, settings. The Domain Manager starts as a registry of projects and domain references; it does **not** change live DNS. Proposed entities: `projects`, `project_translations`, `domains`, `project_media`, `audit_logs`, `owner_settings`, and Supabase `auth.users`. Fields/capabilities include public/private visibility, published/unpublished state, development lifecycle, bilingual descriptions, orbital order, featured status, domain references, and soft deletion.

Future security: disable public registration; single authorized owner; server-side authorization and validation; Supabase RLS; TOTP MFA with AAL2 enforced for private data; protected owner routes; rate limits for authentication; secret isolation; no shared caching of private pages; public-safe fallback only. Public responses and client bundles must contain **no private project metadata**. Hiding private content visually is insufficient. No Supabase project, account, migration, or policy exists from Phase 00.

## Assets and performance

Needed original assets: Hermad mascot, PaimLand logo, Hermad HQ logo, approved `Homedroid-Custom-Icon.png`, official METROPOLIS logo if available, PAIM OS wordmark, and lightweight spatial background. Preserve visual identities; compression/resizing may not alter them. See `phase-00/03_LICENSE_AND_ASSETS.md` for what is provided and missing.

Future targets: Lighthouse Performance ≥90; LCP ≤2.5s; field INP ≤200ms; CLS ≤0.1; initial compressed JS preferably ≤200KB; initial transferred resources preferably ≤1MB; background preferably ≤250KB; individual project icons preferably ≤50KB; decorative boot delay ≤1.5s. These are targets, not achieved measurements. Test ordinary Windows PCs and Android phones with production builds.

## Boundaries and foundation

Phase 00 was audit and architectural decision only. `phase-00/07_FOUNDATION_DECISION.md` selected Option C: independent lightweight Next.js implementation informed by upstream patterns without component copying. Phase 01 initialized `app/`; Phase 02 approved and built the Spatial Glass visual foundation with temporary text branding. Phase 03 Orbital Navigation remains proposed and requires owner approval. Stop at each approved phase boundary. No portfolio, upstream source, DNS, deployment, or Lovable changes were made in Phase 02.

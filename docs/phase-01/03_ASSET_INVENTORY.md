# Original asset inventory

Checked 2026-12-11 in root `assets-original/`. All three originals remain unchanged and outside `app/public/`. Format and dimensions were read with Windows `System.Drawing`; byte sizes came from the files.

**Owner authorization, 2026-12-11 (Asia/Kuala_Lumpur):** The owner explicitly confirmed authorization to use all three listed Hermad branding assets in PAIM OS, including its future public website, and to create optimized web-ready derivatives for branding, favicon, cinematic boot, and About. The owner required preservation of master files, design, colours, proportions, and visual identity, and prohibited mascot regeneration or redesign. This supersedes the Phase 01 unverified-use status.

| Asset | Format | Dimensions | Size | Proposed future use | Status |
|---|---|---:|---:|---|---|
| `hermad-app-icon.png` | PNG | 1312×1199 | 1,275,261 bytes | PAIM OS branding/favicon | OWNER AUTHORIZED |
| `hermad-mascot-3d.png` | PNG | 1254×1254 | 1,261,797 bytes | About | OWNER AUTHORIZED |
| `hermad-mascot-centered.png` | PNG | 1254×1254 | 1,054,491 bytes | cinematic boot | OWNER AUTHORIZED |

Phase 03 derivatives: `app/public/brand/hermad-app-icon.webp` (160×146, 5,532 B), `hermad-mascot-centered.webp` (320×320, 16,768 B), `hermad-mascot-3d.webp` (240×240, 13,830 B), and `app/src/app/icon.png` (64×58, 5,402 B). Pillow Lanczos proportional resize and WebP compression preserved transparency, design, colours, and proportions; no crop, recolour, generation, or redesign. Master SHA-256 values respectively: `98f30af1bfb3a6bcdccc8d4cf5cfe79c9e8a8b01256e290d0a39a22d7fcc9fac`, `33a4632bf7fdb77af39bfc050ccbe21a7fa91ef45b7966b5360a568e5fb7cb2a`, `a25add53243740ad147f347e387e0bce7d33f0b93fc544a0eb5769ad42ba6937`.

Missing: original PaimLand logo, approved Homedroid icon, PAIM OS wordmark, official METROPOLIS logo. Public UI uses text marks for projects without approved art.

Phase 04.1 verification: authorized Hermad masters retained their recorded SHA-256 values and proportions. No new master or generated mascot was introduced. Missing project marks remain temporary text marks pending owner-provided assets.

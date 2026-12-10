# License and asset review

At commit `56747fac`, `LICENSE` is MIT, copyright (c) 2026 Byman. Copies or substantial portions of source must retain the copyright and permission notice. No source was copied into PAIM OS in Phase 00. A future copied component should preserve the license and be named in `THIRD_PARTY_NOTICES.md`, along with third-party package notices where distribution requires them.

MIT coverage of bundled or remotely referenced artwork is **not separately proven**. Classification below concerns proposed PAIM OS reuse, not a legal determination.

| Asset group | Evidence | Classification | Decision |
|---|---|---|---|
| Upstream `public/background/bg.png` (139,374 B) | bundled image, no separate provenance found | UNKNOWN | Do not copy |
| Upstream screenshots (desktop 671,165 B; mobile 139,264 B), favicon | bundled author/branding imagery | NOT REQUIRED | Exclude |
| Upstream `public/*.svg` starter icons | no PAIM OS need | NOT REQUIRED | Exclude |
| Unsplash images in `src/data/photos.ts` and `playlist.ts` | external URLs, no asset-specific grant in repo | UNKNOWN | Exclude |
| SoundHelix MP3 URLs in `src/data/playlist.ts` | remote audio, no grant in repo | NOT REQUIRED | Exclude |
| Font Awesome CSS/webfonts via cdnjs | CDN with separate third-party terms | NOT REQUIRED | Exclude CDN dependency |
| Lucide icons and npm packages | package licenses require package-level review if retained | UNKNOWN | Do not assume repo MIT covers them |

Provided workspace assets: `assets-original/hermad-app-icon.png` (1,275,261 B), `hermad-mascot-3d.png` (1,261,797 B), and `hermad-mascot-centered.png` (1,054,491 B): **PROVIDED**, usage approval/provenance **UNVERIFIED**. Original PaimLand logo, Hermad HQ logo, approved `Homedroid-Custom-Icon.png`, and PAIM OS wordmark: **MISSING**. Official METROPOLIS logo and lightweight spatial background: **NOT REQUIRED YET / UNVERIFIED**. No unrelated directories were searched and no replacement assets were generated.

# PAIM asset inventory

Checked 2026-12-12. Masters are retained in Git-ignored `assets-original/`; listed served derivatives are local to `app/public/`.

| Master | State and served use |
|---|---|
| `paim-brand-logo.png` | PRESENT; original chrome emblem served as `brand/paim-brand-logo.webp` (31,096 B), and favicon. |
| `paim-mascot.png` | PRESENT; original suited human chibi served as `brand/paim-mascot.webp` (58,782 B). |
| `paim-hero-background.png` | PRESENT, 1916×821; served as 1600×686 `brand/paim-hero-background.webp` (24,058 B). |
| `paim-hero-foreground.png` | PRESENT; master retained, intentionally unused because it caused a hard rectangular edge and mascot occlusion. |
| `resume-clay.png` | PRESENT, 1254²; served as 700² `brand/resume-clay.webp` (35,026 B). |
| `paimland-icon.png` | PRESENT, 720×734; original PNG served as `projects/paimland-icon.png` (115,508 B). It was already smaller than a lossless WebP conversion. |
| `homedroid-icon.png` | PRESENT, 256²; served as lossless `brand/homedroid-icon.webp` (48,830 B). Replaces the neutral placeholder. |
| `hermad-mascot-3d.png` | PRESENT; original Hermad robot served as `brand/hermad-mascot-3d.webp` (13,830 B) only on Hermad HQ. |
| `fahim_resume.pdf` | PRESENT, verified two A4 pages, 524,442 B. Local copy plus `resume/page-1.webp` (160,104 B) and `resume/page-2.webp` (207,608 B) support the Resume route. All are Git ignored pending public-release approval. Contains personal contact information and third-party referee contacts; values are not reproduced here. |
| `paim-desktop-v2.png` | PRESENT; approved desktop visual reference, not used as a page background. |
| `github-clay.png` | PRESENT, 1312×1199 RGBA; served on Home and Projects via 640×585 lossless `brand/github-clay.webp` (187,866 B), retaining transparency and colours. |
| Mobile mockup | MISSING; responsive design derived from desktop. Optional owner input for bespoke mobile art direction. |

The earlier inventory entries describing missing PaimLand, Homedroid, and resume assets are superseded. The supplied PaimLand master is PNG, despite an earlier brief expecting WebP.

## Credentials addition

Six approved clay illustration masters are present under ignored `assets-original/credentials/`; their optimized transparent WebP derivatives, sizes, and semantic mapping are listed in `docs/credentials/02_ASSET_INVENTORY.md`. The two V2 Credentials reference mockups are still missing from that folder. No certificate previews are in the public Credentials assets.

# Credentials artwork

Six supplied clay PNG masters are retained unchanged in ignored `assets-original/credentials/`. Optimized alpha WebP derivatives are served from `app/public/credentials/art/`:

| Artwork | Runtime bytes | Use |
| --- | ---: | --- |
| `credentials-total-clay.webp` | 12,642 | Total Credentials statistic |
| `credentials-platforms-clay.webp` | 10,136 | Platforms statistic |
| `credentials-latest-added-clay.webp` | 11,072 | Latest Added statistic |
| `credential-certificate-card-clay.webp` | 16,264 | Standard certificate |
| `credential-certificate-card-clay-alt.webp` | 16,576 | Professional or specialization certificate |
| `credential-badge-clay.webp` | 17,234 | Digital badge |

The original PNGs range from roughly 790 KB to 1.2 MB each. Runtime statistics artwork is 320 px wide; card artwork is 480 px wide except the badge at 400 px. All preserve transparency and aspect ratio. The final card choice is derived from owner reviewed `credentialKind` and `credentialSubtype`, never a filename or extension. The desktop and mobile V2 reference mockups are still absent from the named asset directory; visual matching to them remains blocked until the owner supplies both files.

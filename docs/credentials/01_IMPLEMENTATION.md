# Credentials integration — Phase 04

The existing PAIM Next.js application owns `/credentials` and `/credentials/[id]`. Both routes reuse the site header, footer, typography, navigation, and Silver Clay × Colourful Bento styling. The gallery is a small client component for search, filters, and sorting; the page and detail route read the approved catalog on the server. Detail routes are generated only for catalog IDs. An invalid ID returns the site's 404 page.

The committed catalog is `app/src/data/credentials/catalog.json` (`schemaVersion: 2`) with zero entries. `readCatalog` validates it and fails closed to an error state. `PAIM_CREDENTIALS_FIXTURE` is accepted only outside production for local development; the production bundle always uses the committed catalog. No private certificate or test fixture is imported by the production route.

Gallery statistics count approved catalog entries, distinct nonempty learning platforms, and the latest real `addedAt` date. Unknown addition dates display an em dash. Search covers title, issuer, platform, and category. Filters cover platform, certificate/badge, issue year, and whether an approved verification URL exists. The preview viewer supports multiple readable WebP pages and an enlarged dialog with Escape and focus restoration.

The shared desktop and mobile navigation order is Home, Projects, Credentials, About. Credentials remains active on detail routes. The existing Home, Projects, About, and Resume routes are preserved.

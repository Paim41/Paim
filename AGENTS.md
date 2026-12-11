# PAIM OS — Agent Instructions

## Project identity
PAIM OS is an English-only, responsive personal digital headquarters. Use Spatial Glass and Orbital Navigation. Preserve original project logos and original Hermad branding; Hermad is branding only. Initial projects: PaimLand, Hermad HQ, Homedroid, METROPOLIS. Keep private project records out of the public app.

## Architecture
Follow `docs/phase-00/07_FOUNDATION_DECISION.md` and the approved phase plan. Use lightweight web technologies; avoid unnecessary dependencies and real-time 3D. Strictly separate public and private data.

## Working rules
Inspect before editing. Work one approved phase at a time with small, targeted changes. Reuse suitable components only when justified. Avoid unrelated refactoring, invented requirements, invented test results, and paid services without approval.

## Security
Never expose credentials or private infrastructure metadata. Enforce server-side authorization and database policies. Do not weaken authentication or MFA. Never include private data in public fallback content.

## Scope protection
Do not modify the existing portfolio, other projects, DNS, or Lovable connection. Do not deploy to production without explicit approval.

## Testing and reporting
Run relevant checks after each approved implementation phase. Record actual commands and outcomes using PASS, FAIL, BLOCKED, or NOT TESTED accurately. Update `docs/DEVELOPMENT_LOG.md`. Stop at the approved phase boundary.

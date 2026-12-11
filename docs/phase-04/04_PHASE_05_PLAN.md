# Phase 05 plan — secure Owner Workspace, pending approval

Phase 05 should begin with a security design review and explicit owner approval. Define the single-owner identity, protected route boundaries, server-side authorization, MFA/AAL2 requirements, RLS policies, private/public data separation, secret storage, rate limits, and audit trail before implementing any owner UI or database. Establish tests proving private records never enter public HTML, bundles, metadata, search, sitemap, static files, or API responses. Keep the English-only public Phase 04.1 app functional while protected data infrastructure is designed.

No Owner Workspace feature, Supabase integration, migration, or credential is implemented in Phase 04.

Phase 04.1 approval changes future public and owner-facing copy to English-only. A translation table or locale preference is not part of the current requirement. Reconfirm the data model and visual approval before Phase 05 implementation.

# Foundation decision

> Historical decision for the discontinued PAIM OS concept. The independent lightweight Next.js foundation remains in use; the active product scope is `docs/PAIM_MASTER_BLUEPRINT.md`.

**Recommend Option C: an independent lightweight Next.js implementation inspired by BymanOS architecture, without copying its components.** This is an architectural decision for Phase 01, not an application initialization.

Scores are estimates of *future suitability*, not benchmark results. Weighted score = sum(weight × score/5).

| Criterion | Weight | A full fork | B selective reuse | C independent |
|---|---:|---:|---:|---:|
| Design compatibility | 25 | 2 | 4 | 5 |
| Performance potential | 25 | 1 | 3 | 5 |
| Implementation/maintenance effort | 20 | 2 | 3 | 4 |
| Security/backend compatibility | 15 | 2 | 4 | 5 |
| License/asset compatibility | 10 | 2 | 3 | 5 |
| Vercel compatibility | 5 | 4 | 5 | 5 |
| **Weighted total /100** | | **37** | **70** | **96** |

A: Mac/iOS windows, dock, Dynamic Island, personal content, dual hydrated trees, and Motion throughout require extensive removal; current audit has 17 dependency advisory entries. Next/Vercel works, hence 4/5 deployment. A public deployment of the **audited exact lockfile** is a security blocker until addressed. B: a clean app separates data and routes, but the attractive reusable pieces (`GlassCard`, search, boot, registry) are either trivial or coupled to Motion and upstream Mac fields, so adaptation has moderate benefit. Asset provenance remains unresolved if copied. C: smallest designed surface for orbital SVG, semantic buttons, bilingual dictionaries, and public/private boundaries; avoids upstream asset/license coupling and unnecessary dependency baggage. It still needs careful build, security implementation, and actual performance proof. C's high performance score is *potential from lower planned complexity*, not a measured result.

Useful upstream ideas: central registry, responsive presentation, command search, deep-link intent, glass styling. Exclude dock, window manager, simulated mobile chrome, music/photos/terminal, personal data, wallpaper, CDN assets, and boot implementation. Estimated effort: C requires moderate original UI work, but less removal and ongoing patch burden than A; B saves little once accessibility and security are added. MIT notice applies if any source is later copied; C currently copies none. Remaining uncertainties: final original logo permissions, actual performance on ordinary Android/Windows devices, auth details, free-tier usage, domain state, and future package advisories.

## Free-tier feasibility (official documentation checked 2026-12-11)

- [Vercel Hobby](https://vercel.com/docs/plans/hobby) is free for personal, non-commercial use, with included function/CPU/transfer limits. Usage above limits can pause service; verify PAIM OS use remains eligible. [Vercel plans](https://vercel.com/docs/plans) describe 100GB fast data transfer and Hobby pause behavior. No external apps should be embedded or preloaded.
- [Supabase Free](https://supabase.com/pricing) currently lists two active projects, 500MB database, 1GB storage, 50,000 MAU, 5GB egress. [Inactive free projects may pause after about seven days](https://supabase.com/docs/guides/platform/free-project-pausing), so an always-available owner workspace is not guaranteed at RM0. TOTP/AAL2 and RLS are [documented capabilities](https://supabase.com/docs/guides/auth/auth-mfa); implement policy checks server-side and in RLS.
- [GitHub Free](https://docs.github.com/en/get-started/learning-about-github) can host source; no repository or action was created. Confirm any future CI quota before relying on it.
- Existing Exabytes domain can point to a future host, but DNS connection and renewal were not checked or changed. Existing renewal and Codex subscription are outside the additional operating target. Free-tier eligibility is **not** a guarantee of uninterrupted zero-cost operation.

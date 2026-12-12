# Phase 05 proposal — requires new owner approval

1. Owner intentionally selects copies for `CERT/PUBLIC/`, reviews each visible page and public metadata, classifies kind/subtype, and approves the exact content hash.
2. Reprocess and export locally, then review the proposed public catalog and preview package. Revoke or correct any unsafe item before import.
3. Dry run the PAIM importer and inspect the complete staged diff. Import only the approved batch; rerun local tests, privacy review, and visual QA.
4. With separate owner authorization, plan Windows synchronization and scheduling. Keep local logs, dry run, idempotence, and safe Git synchronization. Decide separately whether and when to push, deploy, and configure a shortcut domain.

Phase 04 stops at a local code checkpoint with an empty public catalog. No Task Scheduler, push, deployment, or DNS work is authorized here.

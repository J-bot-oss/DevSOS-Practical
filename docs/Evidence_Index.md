# DevSOS evidence index

As of 27 November 2026. This index contains relative locations and evidence scope only. Originals are private, ignored local files; they are not GitHub attachments. Blank templates are not actual participation or acceptance evidence.

| Evidence / record | Location | Meaning and limitation |
| --- | --- | --- |
| Website checkpoint | Git commit `a67cd1f` | Milestone 2 source and persistent suite; CSS fix is commit `4c5c3d5`. The reviewed guide prose clarification is part of this checkpoint and identified by tested source hashes. |
| Guide validation report/checklists | `evidence/2026-11-27-guide-validation-windows/validation-report.md` | Limited Windows safe checks and simulations; full recovery/platform limits recorded. |
| Guide primary results/original output | Same folder: `results.json`, `terminal-evidence.txt`, `validation_runner.py` | 30 PASS, one sandbox-related FAIL, nine NOT TESTED. Preserve all originals. |
| Separate clone retest | Same folder: `clone-retry-results.json`, `clone-retry-terminal-evidence.txt`, `clone_retry.py` | Four passing local-fixture retest steps; no remote clone/approval claim. |
| Original evidence checksums | Same folder: `sha256-manifest.json` | Reverified unchanged before/after QA; do not rewrite it to describe a later website version. |
| Persistent suite outputs | `evidence/2026-11-27-final-website-qa/persistent-checks-terminal.txt`, `persistent-checks-results.json` | Exact syntax/whitespace commands and 44 persistent passes per Chrome/Edge run. |
| Additional QA and runner output | Same folder: `qa_runner.cjs`, `qa-runner-terminal.txt`, `additional-browser-results.json` | 35 PASS, one enlarged-text FAIL, three NOT TESTED additional cases. Extra evidence-only checks are separate from the persistent suite. |
| Screenshots / inspection | Same folder: `screenshots/`, `visual-inspection.md` | Nine normal initial-viewport captures plus six root-text-scaling captures. Normal nine and failing enlarged-text screenshot inspected; geometry for whole-document width. Not full physical-device/long-document visual coverage. |
| Browser network/storage | Same folder: `browser-network-events.json`; storage results inside `additional-browser-results.json` | Fresh-profile navigation/selection capture; zero external page requests and empty tested storage; incidental favicon 404 recorded. |
| External-link audit | Same folder: `check_external_links.cjs`, `external-links-terminal.txt`, `external-links-results.json` | 14 HTTP 200 responses; permission/procedure validity not inferred. |
| Initial QA evidence integrity | Same folder: `sha256-manifest.json` | Original snapshot checksums; not a digital signature or external timestamp. Later retest has its own manifest. |
| Heading defect closure/retest | `evidence/2026-11-27-m4-d02-heading-retest/retest-report.md`, before/after result JSON, terminal logs, `static-checks.json`, `screenshots/`, `retest.cjs` and `sha256-manifest.json` | M4-D02 CLOSED/PASS: 503px before, 360px after at 375px/200%; 36 layout cases and 44 persistent assertions per after-fix browser. Original failure retained. |
| QA integrity/backup helper | `evidence/2026-11-27-final-website-qa/review-and-integrity.json`, `backup_recovery.py` | Source/privacy review and original backup helper; not a new current-version backup. |
| Traceability and summary | `docs/Requirements_Traceability.md`, `docs/Test_Summary_2026-11-27.md` | All packages/acceptance criteria and honest coverage statuses. |
| Defects and progress | `docs/Defect_Retest_Log.md`, `docs/Progress_Update_2026-11-27.md`, `docs/Schedule_Summary.md` | Actual known outcomes and remaining dependencies; baseline preserved. |
| Blank learner/reviewer forms | `docs/templates/` | Templates only. Save actual completed forms in ignored evidence, avoiding unnecessary personal data. |
| Risk/quality-plan review | `docs/Quality_Plan_Review_2026-11-27.md` | Markdown plan is safe for a separate deliberate staging review; plan itself remains unchanged/untracked. |
| Local submission-recovery archive | `docs/local/backups/DevSOS_evidence_2026-11-27.zip` | Verified private pre-fix same-disk archive; excludes later D02 fix/retest and documentation corrections. New snapshot and off-device copy pending. |
| Local restore receipt | `docs/local/backups/backup-verification-2026-11-27.json` | Actual archive checksum and 57-file restore/hash check for the original snapshot; later work is not covered. |

## Submission handling

Follow `evidence/README.md`. Preserve failed attempts and retests separately. Do not force-add ignored files, publish local user paths/consent/feedback, or upload an archive without approval. A later sanitized summary is a separate reviewed derivative, not an overwritten original. The backup procedure is in `Evidence_Backup_Plan.md`.

Actual learner consent/feedback, representative decision, handover/transfer, final actual costs and closure records are not present in this index because they have not been supplied or performed. Add only genuine records on their actual dates.

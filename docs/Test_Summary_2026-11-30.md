# DevSOS submission regression checks

**30 November 2026**, Africa/Nairobi. Current source is HEAD `055fb12` plus uncommitted changes. Today's website edit changes status prose only, from learner review pending to received learner feedback/formal acceptance pending; prior repository-folder clarification retained. Three pages/four guides and all command instructions, CSS and selector logic remain unchanged. The selector's status message text changed; behaviour did not.

## Actual results

Evidence: private `evidence/2026-11-30-submission-reconciliation/`. The unchanged evidence-only `retest.cjs` copy executes the persistent suite with extra layout checks inserted in memory. Committed `website/tests/check.cjs` was not changed.

| Executed command/check | Result |
| --- | --- |
| `node website/tests/check.cjs` before today's status edit | 44 PASS, exit 0; Chrome 158.0.8127.37. Preserved as `pre-status-persistent-chrome-terminal.txt`; not the post-edit result. |
| `node evidence/2026-11-30-submission-reconciliation/retest.cjs after chrome` | 44 persistent PASS, exit 0; Chrome 158.0.8127.37. |
| Same harness with `after edge` | 44 persistent PASS, exit 0; Edge 158.0.4370.45. |
| Extra responsive matrix in those runs | 36 PASS, zero FAIL: three pages × 375/768/1366 CSS px × 100%/200% root text × two browsers. 900px viewport height/device scale 1. Document width, H1 text rectangles and main bounds checked. |

Both post-edit runs use isolated browser profiles and loopback servers outside the restricted execution sandbox; previous sandbox failures remain in older evidence. Edge reported retaining its temporary test profile during cleanup. No normal user profile was used. Browser metadata, source SHA-256 values, terminal outputs and genuine rendered-page captures remain private. A capture is not itself a completed visual audit.

Persistent coverage includes all nine normal page/width combinations, local targets, four guide structures, category/guide selection, resets/fragments, actual keyboard events, focus/status, JavaScript-off fallback, direct file opening and script exceptions. No new product regression found within the executed checks. M4-D02 remains closed within recorded conditions.

Independent data checks read original Excel cells without editing/recalculating the workbooks. Consent and task counts reconcile exactly to two learners, 12 completed, 10 independent, two assisted. Learner self-report discrepancy and incomplete response are preserved. Original and private-copy hashes match. The budget input range is blank and monitoring review incomplete; no actual cost is derived from it.

Syntax/whitespace, local Markdown-link review, public privacy/accuracy review, original-source preservation and backup restoration outcomes are retained in `review-checks.json`, `source-preservation.json` and the new backup receipt indexed by `Evidence_Backup_Plan.md`. These receipts, rather than a planned checklist, provide actual final-check outcomes.

## Limits retained

Automated hashes identify today's candidate, **not the unrecorded learner-session version**. The input audit's initial missing-learner note was captured before discovery on D:; `learner-export-cells.json` and `learner-reconciliation.json` supersede that note. Prepared evaluation and consultation sources remain missing.

Learner tasks do not prove command execution or successful repair. Real installation/PATH/alias/version-manager/policy repair, remote/damaged-repository recovery, macOS/Linux/WSL trials, native toolbar zoom, physical devices, screen readers and exhaustive long-document visual coverage remain untested/partial. Root-text injection is not native zoom. External links/network/storage/provenance were not re-audited today; their 27 November results remain historical. Formal acceptance, handover and off-device transfer are not test results.

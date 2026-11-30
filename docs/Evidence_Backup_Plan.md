# Private evidence backup and submission recovery

Prepared 27 November 2026. Original snapshot scope: the Windows-validation and initial-QA evidence folders, website source and Markdown records/forms as they existed at snapshot time. Private Word charter, receipts and any future participant records are not automatically included by this task's snapshot.

## Local recovery copy

Evidence-only helper command: `python evidence/2026-11-27-final-website-qa/backup_recovery.py`. It refuses to overwrite an existing archive/receipt. Keep the helper and its actual receipt; a script existing without a passing receipt is not proof of recovery.

- Archive: `docs/local/backups/DevSOS_evidence_2026-11-27.zip`.
- Actual verification receipt: `docs/local/backups/backup-verification-2026-11-27.json`.
- Both locations are covered by existing ignore rules. Neither `.gitignore` nor repository privacy settings are changed.
- The snapshot is a copy. Original evidence stays in place, with its original manifest unchanged. The archive must not include itself, `.git`, credentials or unrelated personal artifacts.
- Validation must read/test every ZIP entry, restore to a fresh owned temporary directory and compare every restored file with its source SHA-256. Resolve/check the temporary path before cleanup. Record archive SHA-256 and counts only after an actual successful check.
- The receipt is stored beside, outside the archive. Its existence is not assumed: use its actual result. The archive represents the files at snapshot time; later changes require a new dated/versioned archive and new restore verification, not silent overwrite of original evidence.

## Verified snapshot and current coverage gap

The receipt records a successful 57-file fresh restore/hash check. The archive checksum and archived contents were reverified during this review. It is a pre-fix snapshot: it excludes the M4-D02 heading retest, CSS fix `4c5c3d5` and later documentation corrections. Preserve it; a separately verified v2 snapshot is described below, and later changes require another version before submission. The original receipt/manifest was not rewritten to imply current coverage.

## Remaining off-device and submission steps

1. The project owner selects a private approved USB/off-device destination or institution-approved private storage. No upload or external copy is authorized/performed by this document.
2. Copy the archive and receipt there, verify the archive hash matches the receipt, and perform an appropriate read/restore check. Keep access restricted; assess encryption/access rules for participant data before adding such records.
3. Before submission, add actual approved review/handover records if available, create a new snapshot if contents changed, and test restoration again. Record the actual transfer time/destination privately.
4. Confirm the assessor's required submission format and who may receive private evidence. Use sanitized summaries for wider sharing; never replace originals with redactions.

**Same-disk recovery does not protect against loss of this computer/drive.** Off-device duplication, final submission transfer and retention/deletion arrangements remain pending. GitHub alone does not back up these ignored evidence files. No submission, upload or stakeholder receipt is claimed.

## Submission-preparation refresh on 27 November (v2)

The original archive already contains all eight Windows-validation files and all 28 initial Milestone 4 QA files unchanged. The post-backup addition is the complete **27-file `evidence/2026-11-27-m4-d02-heading-retest/` folder**. Keep the QA folder in the new archive even though it is not missing from the old one. The comparison also identifies changed source/Markdown records; do not relabel the old ZIP as current.

Verified v2 snapshot locations:

- `docs/local/backups/DevSOS_submission_preparation_2026-11-27_v2.zip`
- `docs/local/backups/backup-verification-2026-11-27-v2.json`
- Helper and actual comparison/integrity records: `evidence/2026-11-27-submission-preparation/`.

The helper must refuse existing archive/receipt paths. It includes all three earlier evidence folders, the new submission-preparation folder, website files and repository-safe Markdown documents/forms at snapshot time, the private named closure draft, selected original local Word/Excel planning artifacts and the original backup receipt. It excludes ZIP archives, `.git`, debug inspection dumps and unrelated personal artifacts. Original Word/Excel artifacts remain historical originals, not newly reconciled actuals. Private named/planning data makes this a **private assessment backup**, not a public release package.

The v2 receipt records **102 files**, a passing ZIP CRC test and a successful fresh restore/content-hash comparison. The archive checksum and all archived content hashes were reverified during this review. The receipt is stored outside the ZIP. This documentation review makes later portable-path, Pending-status and backup-description edits; those edits are not in the preserved v2 snapshot and require a new version before submission. No off-device copy or upload is implied. Later participant, cost, review, handover or closure records require another versioned snapshot and restore check before submission.

## Submission refresh on 30 November (v3)

New private locations (earlier archives/receipts retained):

- Archive: `docs/local/backups/DevSOS_submission_2026-11-30_v3.zip`.
- Actual verification receipt: `docs/local/backups/backup-verification-2026-11-30-v3.json`.
- Helper, original-preservation check, source review and current test/learner reconciliation: `evidence/2026-11-30-submission-reconciliation/`.

The new snapshot includes all current evidence folders (including byte-identical original learner/observer exports), website, public Markdown records/templates, selected original local Word/Excel planning artifacts and private closure draft, root README/ignore rules/charter, and earlier backup receipts. It excludes ZIP archives, `.git`, temporary builds/inspection dumps, credentials and unrelated files. It cannot include the missing prepared learner evaluation or consultation record/transcript/recording. Raw exports and named local artifacts make this private assessment/recovery material.

The helper refuses to overwrite an existing archive or receipt. It records member/source SHA-256 values, tests ZIP CRC, restores into a fresh private directory under the workspace and compares every restored member with its source hash. The receipt is outside the ZIP; its actual results are authoritative for verification and membership. `source-preservation.json` checks the pre-existing private evidence/plans/older archives and original external Excel exports. Later source/document/participant changes require another versioned snapshot; do not relabel this ZIP.

**Still required:** copy this private archive and its receipt to an owner-approved off-device destination; verify matching archive SHA-256 and readable/restorable contents at that destination, and record actual date/access privately. No destination has been agreed and no copy/upload/submission is performed by this preparation task. Clarify private participant-record access and retention before wider assessment distribution. Same-disk verification is separate from off-device recovery and recipient submission access.

## Later 30 November review-record refresh (v4)

The owner-reported in-person review/verbal approval record and current private closure draft are additions after v3. Preserve v3 unchanged; its receipt does not cover these later records/public-document updates.

New private archive: `docs/local/backups/DevSOS_submission_2026-11-30_v4.zip`. Verification receipt: `docs/local/backups/backup-verification-2026-11-30-v4.json`. Helper/checks: `evidence/2026-11-30-owner-reported-review/verify_and_backup.py` and `verification.json`. Use the actual receipt for file count, archive SHA-256, CRC and fresh restore/every-file hash result. The snapshot includes current evidence/public records, the new named private records, learner originals, website and selected local planning artifacts/earlier receipts; ZIPs/Git metadata/temporary outputs are excluded. It is private assessment material, not a public release. Website hashes are checked against the prior tested inventory; this documentation-only update does not imply new browser tests.

Off-device duplication, destination hash/read verification and actual submission/recipient access remain required and unperformed. Later amendments need another versioned snapshot; do not relabel earlier archives or infer event dates/versions from archive timestamps.

## Latest owner clarification snapshot (v5)

The cost/no-unpaid-obligation confirmation and owner-confirmed 27 November demonstration date supersede earlier unknowns. Current private locations: `docs/local/backups/DevSOS_submission_2026-11-30_v5.zip` and `docs/local/backups/backup-verification-2026-11-30-v5.json`. Helper and actual checks: `evidence/2026-11-30-owner-cost-review-clarification/verify_and_backup.py` and `verification.json`. Use the actual receipt for counts, CRC and fresh restore/every-file SHA-256 results. Scope remains current public records/site, private evidence/learner originals/owner accounts, selected local planning/closure artifacts and earlier receipts, excluding ZIPs/Git/temporary outputs. Previous snapshots are preserved; the pre-clarification current closure draft is separately preserved privately. Independent transaction evidence and written stakeholder sign-off are not created by an archive.

Still required before submission: actual handover/access and approved off-device archive-plus-receipt copy, with matching hash/readability verification at that destination. No off-device transfer or submission is performed by this local refresh. No website files changed; historical browser tests are retained rather than presented as new runs.

## Financial finalization snapshot (v6)

The explicit final owner declaration and consistently finalized financial status are captured separately after v5. Current private archive: `docs/local/backups/DevSOS_submission_2026-11-30_v6.zip`; actual verification receipt: `docs/local/backups/backup-verification-2026-11-30-v6.json`. Helper/checks: `evidence/2026-11-30-cost-finalization/verify_and_backup.py` and `verification.json`. Use the actual receipt for membership, SHA-256, CRC and fresh restore/every-file hash outcomes. Earlier originals, declarations and archives remain preserved. Scope/exclusions and private handling are unchanged. No independently audited cost evidence, written approval or reviewed-version identification is created by this snapshot. Off-device archive/receipt copy, destination verification, actual handover/access and submission remain outstanding.

## Later v6 cloud-transfer report and independent local comparison

The owner reports private cloud upload/retrieval of v6 and a matching PowerShell result. Independent hashing of both supplied local archive files now confirms identical SHA-256 and sizes, agreement with the original v6 receipt, matching archive-member hashes and passing ZIP CRC in both files. Exact hashes, file size, comparison/filesystem timestamps and supplied storage paths are retained only in a private verification receipt, not this public document.

This supports integrity of the retrieved historical v6 copy. Cloud upload/download provenance, remote permissions/retention and off-device disaster restore were not independently observed; the second local copy resides on the same drive. Do not convert this into independent verification of the cloud account or assessor receipt. v6 excludes subsequent documentation and receipts; preserve it and create/verify a new complete latest-pack snapshot before final backup/handover. Ensure that archive and its receipt are retained in approved private off-device storage with actual retrieval/readability results. Actual handover/access, institutional submission and authorized closure remain pending.

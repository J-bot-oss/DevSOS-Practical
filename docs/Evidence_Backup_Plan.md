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

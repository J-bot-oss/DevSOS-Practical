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

The receipt records a successful 57-file fresh restore/hash check. The archive checksum and archived contents were reverified during this review. It is a pre-fix snapshot: it excludes the M4-D02 heading retest, CSS fix `4c5c3d5` and later documentation corrections. Preserve it and create a new versioned snapshot/receipt before submission. The original receipt/manifest was not rewritten to imply current coverage.

## Remaining off-device and submission steps

1. The project owner selects a private approved USB/off-device destination or institution-approved private storage. No upload or external copy is authorized/performed by this document.
2. Copy the archive and receipt there, verify the archive hash matches the receipt, and perform an appropriate read/restore check. Keep access restricted; assess encryption/access rules for participant data before adding such records.
3. Before submission, add actual approved review/handover records if available, create a new snapshot if contents changed, and test restoration again. Record the actual transfer time/destination privately.
4. Confirm the assessor's required submission format and who may receive private evidence. Use sanitized summaries for wider sharing; never replace originals with redactions.

**Same-disk recovery does not protect against loss of this computer/drive.** Off-device duplication, final submission transfer and retention/deletion arrangements remain pending. GitHub alone does not back up these ignored evidence files. No submission, upload or stakeholder receipt is claimed.

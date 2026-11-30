# DevSOS requirements to test traceability

As of 30 November 2026. Baseline: `WBS.md`, `Schedule_Summary.md` and `Risk_Communication_Quality_Plan.md` (baseline checkpoint `c4b8cd5`). Recorded automated-test source base `055fb12` plus local guide clarification/status edits; earlier source includes CSS fix `4c5c3d5` and implementation `a67cd1f`. Exact source hashes identify each tested working copy. The learner-session website version is unverified. Baseline dates are unchanged.

Stakeholder consultation feedback received is owner-reported on 29 November; the expected private consultation folder/record/transcript remain missing. Recommendation mapping is blocked; interview date unconfirmed and formal acceptance pending. Original Excel exports now establish two consenting learner usability trials dated 30 November: Q10 criterion met with limitations. See `Learner_Evidence_Reconciliation_2026-11-30.md` and `Feedback_to_Action_2026-11-29.md`.

Earlier owner report, before the latest clarification: a computing lecturer reviewed the website during an in-person demonstration and verbally approved it, initially without an event date. The clarification below now supplies the owner-confirmed actual date; exact shown version, features and Q11 authority remain unestablished. This is reported verbal approval, not independently documented final acceptance.

Latest owner clarification, recorded 30 November: the actual demonstration/verbal-approval date is **Friday, 27 November 2026**, owner-confirmed; exact reviewed version, features, decision scope and representative authority remain unestablished. No written sign-off or acceptance of later changes is supplied. Owner also confirms UGX 0 expenditure and no unpaid obligations: UGX 50,000 unspent planned budget, owner-reported and independently unverified. This supersedes earlier date/cost unknowns, not the original schedule/budget baseline.

## Status definitions

- **PASS:** the stated requirement/check has supporting recorded results within the declared coverage.
- **PARTIAL:** some supporting work exists but completion criteria or coverage remain open.
- **FAIL:** an executed check did not meet its expected result and has no passing correction/retest.
- **NOT TESTED:** no actual trial of the stated scenario/platform occurred.
- **PENDING EXTERNAL REVIEW:** actual participant/reviewer input or decision is still required.

These statuses describe evidence, not percentage completion or approval. A passing structural/browser check is not proof that a troubleshooting procedure repairs a real machine.

29 November regression update: M5-QA refreshes Q05 and Q06 evidence with 44 passing persistent checks per browser and 36 passing layout cases at the existing widths/text scales. Q04 has three additional safe Windows folder checks, not recovery validation. Q04, Q06, Q08 and Q09 remain PARTIAL under their existing limitations; Q07/Q08 network, storage, links and provenance observations below retain their original 27 November coverage. No new complete-readiness claim is made.

30 November update: M6-QA retests the public status wording after genuine learner feedback was reviewed. Q10 is now PASS for its recorded criterion; this does not expand Q04 or close Q11. Current readiness is `Submission_Readiness_2026-11-30.md`; older dated summaries remain historical. M6-C preserves unknown actual costs. New archive/restore receipt is indexed in `Evidence_Backup_Plan.md`; off-device copy/transfer remain pending.

## Evidence keys

| Key | Actual record |
| --- | --- |
| M2 | Commit `a67cd1f`; three-page implementation, four guides, `website/README.md` and persistent `website/tests/check.cjs`. |
| M3 | `evidence/2026-11-27-guide-validation-windows/validation-report.md`, `results.json`, original terminal transcript and separate clone-retest files. Windows safe checks and child-PATH simulations only. |
| M4-P | `evidence/2026-11-27-final-website-qa/persistent-checks-results.json` and `persistent-checks-terminal.txt`: syntax/whitespace checks, 44 persistent checks per browser in Chrome 157 and Edge 158. |
| M4-A | Same folder: `additional-browser-results.json`, `browser-network-events.json`, `qa-runner-terminal.txt` and saved `qa_runner.cjs`. Extra Chrome cases; separate from persistent suite. |
| M4-V | Same folder: `screenshots/` and `visual-inspection.md`: 900px-high viewport captures at 375/768/1366px, plus text scaling. Not a physical-device trial or exhaustive full-document visual audit. |
| M4-L | Same folder: `external-links-results.json` and `external-links-terminal.txt`: 14 distinct documentation URLs returned HTTP 200. Reachability only. |
| M4-D | `Defect_Retest_Log.md`; M4-D02 is CLOSED/PASS. |
| M4-R | `evidence/2026-11-27-m4-d02-heading-retest/retest-report.md`, before/after results, terminal logs, screenshots and manifest: 36 layout cases and 44 persistent assertions per after-fix browser passed. |
| M4-B | `Evidence_Backup_Plan.md`; preserved original archive and versioned v2 submission-preparation paths under ignored `docs/local/backups/`. Use actual receipt for refreshed restore results; off-device recovery/submission remain pending. |
| M4-T | `templates/Learner_Usability_Test_Template.md` and `templates/Stakeholder_Review_Template.md`: blank templates, no actual trials/approval. |
| M5-QA | `evidence/2026-11-29-guide-review-qa/`: current-source hashes, 44 persistent checks per Chrome/Edge run, 36 layout cases total, three Windows folder checks, original sandbox failures and separate successful reruns. See `Test_Summary_2026-11-29.md`. |
| M5-F | `Feedback_to_Action_2026-11-29.md`: owner-reported consultation receipt; missing private record/transcript prevent verified recommendation mapping. Independent inspection findings are labelled separately. |
| M6-L | Original learner/observer exports, byte-identical private copies and cell/count reconciliation in `evidence/2026-11-30-submission-reconciliation/`; public `Learner_Evidence_Reconciliation_2026-11-30.md`. Two consenting learners; observer 12/12 completed, 10 independently, two assisted. Prepared evaluation file not located. |
| M6-QA | Same new private folder: post-status-edit Chrome/Edge results/logs with exact source hashes; `Test_Summary_2026-11-30.md`. Earlier tests remain historical. |
| M6-C | Read-only original budget-cell audit; 30 November addendum in `Cost_Reconciliation_2026-11-27.md`. No actual transactions/evidenced complete reconciliation. |
| M7-S | Private `evidence/2026-11-30-owner-reported-review/Stakeholder_Demonstration_Acceptance_Record.md`: owner's account of an in-person review and verbal approval; recorded 30 November, event date/version/authority unconfirmed. No signature, reviewer-authored statement or feature checklist supplied. |
| M8-O | Private `evidence/2026-11-30-owner-cost-review-clarification/Owner_Clarification_Record.md`: later owner confirmation of 27 November demonstration/verbal approval, zero spending and no unpaid obligations. Supersedes M7-S date/M6-C current-cost unknowns; originals preserved. Current costs: `Cost_Reconciliation_2026-11-30.md`. |

## Q01–Q12 acceptance checks

| Requirement | WBS coverage | Tests / evidence and actual outcome | Status / remaining condition |
| --- | --- | --- | --- |
| Q01 Exactly Home, Troubleshooting Guides, About & Resources | 1.4.1–1.4.3 | M2 inventory; M4-P opens all three pages; one H1 per page; M4-A nine menu-navigation combinations pass. | PASS within local-browser scope. |
| Q02 Four distinct selected guides covering Git/Python/Node.js | 1.1.1; 1.5.1–1.5.4 | M2/M4-P four-article inventory; topics: Git unavailable, not a repository, Python unavailable, npm unavailable. This matrix records the current selected scope without claiming a retroactive 19 November approval. | PASS for inventory/selected scope; formal stakeholder review separate. |
| Q03 Explanation, cause, numbered steps, result check, sources | 1.3.2; 1.5.1–1.5.4 | M4-P/M5-QA check required sections; four guides reviewed 29 November. Folder-change expected result and stop instruction added; three Windows checks pass. M4-D01 remains supported by M3. | PASS for content structure, not full technical recovery validation. |
| Q04 Accurate troubleshooting validated on suitable setups | 1.5.1–1.5.4 | M3 primary 30 PASS/1 environmental FAIL/9 NOT TESTED; separate local-clone retest 4 PASS. Original failure preserved. | PARTIAL: real installs/PATH/alias/version-manager/policy repair and other-platform trials remain untested. |
| Q05 Every internal link, selector and keyboard operation | 1.3.2; 1.4.2; 1.6.1 | M4-P local target inventory, all categories/guides/reset/fragments, skip link, real Tab/Enter/arrow events and focus/status; M4-A nine menu clicks and four guide selections pass. | PASS for recorded controls and destinations; no screen-reader claim. |
| Q06 Responsive layouts and browser compatibility | 1.3.1; 1.6.1 | M4-P nine normal page/width combinations pass per browser. M4-V initial-viewport screenshots inspected. M4-A original scaling failure retained; M4-R later passes all 36 page/width/root-text cases in Chrome/Edge. | PARTIAL: M4-D02 closed; native zoom and full long-document visual audit remain untested. |
| Q06 extra: 375px with root text 200% | 1.6.1 | M4-A/M4-R before: 503px document at 375px. M4-R after: 360px; root/H1 32px/64px unchanged in both browsers. | PASS after correction; M4-D02 closed. Original FAIL retained. |
| Q07 No accounts, backend, command execution, visitor personal data or tracking | 1.1.1; 1.4.1–1.4.3; 1.6.1 | Source read; M4-A no forms/storage/cookies/IndexedDB/service workers; zero external HTTP(S) page requests during local navigation and selector use. | PASS within that fresh-profile local session. External documentation sites have their own behaviour. |
| Q08 Working learning links and permitted content | 1.4.3; 1.6.1 | M4-L all 14 URLs HTTP 200; official links/source references present. No external fonts/UI packages/images are loaded by the website. | PARTIAL: reachability passed; independent complete content-permission provenance is not established. |
| Q09 Dated results, defect log, corrections and retests | 1.6.1 | M3 originals, M4 raw results, this matrix, dated summary and defect/retest log. | PARTIAL: M4-D02 closed; untested essential guide scenarios and other evidence gaps prevent complete ready-for-acceptance status. |
| Q10 Two consenting learners actually try a guide and provide feedback | 1.1.2; 1.6.2 | M6-L: learner consent C2:C3 and observer confirmation D2:D3; observer tasks F2:K3 give 12/12 completed, 10 independently and two assisted. Learner 1 self-reports six independent; incomplete `git rev-parse` answer preserved. | PASS for two consenting usability trials/feedback; LRN-01–04 follow-up remains. No repair/execution claim; learner-session version unverified. |
| Q11 Representative's explicit dated decision on identified version | 1.6.2 | Owner reports in-person verbal approval on Friday 27 November of the intended submission website version. No written confirmation; exact demonstrated commit/hash, authority and decision scope independently unverified. | PARTIAL: DATED VERBAL APPROVAL OWNER-REPORTED. Intended-version description does not identify exact bytes or establish acceptance of later changes/30 November learner findings. Genuine version/authority/decision scope and essential-check disposition still required; no signature/written-only criterion added. |
| Q12 Demonstration, transfer, issue/cost records, lessons and archive index | 1.7.1–1.7.2 | Owner-reported demonstration dated 27 November; version/coverage unknown. Owner-reported zero-spending/no-obligation reconciliation complete; independent verification absent. | PARTIAL: actual transfer/access, final demonstration coverage, authorized closure and Q11 evidence outstanding. Costs retained on explicitly owner-reported basis. |
| Additional coverage: native zoom, screen reader, physical phone/tablet | 1.6.1 | Explicit M4-A NOT TESTED cases. Headless CSS/text simulations are not these trials. | NOT TESTED. |

## All 18 WBS work packages

| Package | Requirement / current evidence | Status / outstanding work |
| --- | --- | --- |
| 1.1.1 | Three pages, four selected topics, exclusions and test mapping now recorded in M2 and this matrix. | PARTIAL: requirements target 19 November passed without a separate dated baseline requirements record found; do not backdate this matrix. |
| 1.1.2 | Two learners' participation/anonymous academic-use consent and observer confirmation now evidenced by M6-L. Owner-reported consultation sources missing. | PARTIAL: confirm access/retention, learner-session version and acceptance authority; obtain consultation inputs. |
| 1.2.1 | WBS, schedule summary/local workbook, budget summary/local workbook exist. | PARTIAL: this QA task does not revalidate workbook formulas, resource estimates or baseline approval. |
| 1.2.2 | Report 2 prepared 30 November; learner/test/issue records and financial reconciliation FINALIZED on explicit owner declaration of UGX 0 expenditure/contingency usage and no payments/obligations. | PARTIAL for report distribution and issued 24 November report/history gaps. Independent transaction audit not performed; disclosed limitation, not a pending owner cost confirmation. |
| 1.2.3 | Private snapshot/restore receipts; owner-reported v6 cloud upload/retrieval; independent supplied-local-copy SHA-256/size/ZIP integrity match to original v6 and receipt. | PARTIAL: cloud provenance/permissions/off-device disaster restore not directly observed; latest-pack refresh/backup and actual submission transfer outstanding. Matching v6 does not cover subsequent edits. |
| 1.3.1 | Existing responsive layouts/navigation and M4-V screenshots. | PARTIAL: original three wireframes/navigation baseline due 22 November not found; screenshots are not retrospective wireframes. |
| 1.3.2 | Consistent guide sections/readable styling and focus implementation. | PARTIAL: implementation exists and M4-D02 is closed; separate original design notes not found. |
| 1.4.1 | Home purpose and links; M4-P/M4-A normal layouts/navigation pass. | PASS within local-browser test scope. |
| 1.4.2 | Guides page/selector/four guides; normal and 200% root-text matrix passes after correction. | PASS within recorded local-browser scope; technical guide validation separate. |
| 1.4.3 | About/resources page and navigation implemented; external URLs reachable. | PASS for page implementation/reachability; Q08 permission review remains separate. |
| 1.5.1 | Git unavailable guide; M3 GIT-01–05. | PARTIAL: real install/PATH repair and macOS/Linux/WSL trials untested. |
| 1.5.2 | Python unavailable guide; M3 PY-01–08. | PARTIAL: real install/alias repair and macOS/Linux trials untested. |
| 1.5.3 | npm unavailable guide; M3 NPM-01–08. | PARTIAL: real install/version-manager/policy repair and other-platform trials untested. |
| 1.5.4 | Not-a-repository guide; disposable Windows fixtures and successful separate clone retest. | PARTIAL: damaged metadata, remote clone/access, linked working tree and macOS/Linux trials untested. |
| 1.6.1 | Persistent/extra QA, screenshots, link checks, defect log and summary. | PARTIAL: M4-D02 closed; declared coverage/provenance gaps remain, target 29 November. |
| 1.6.2 | M6-L satisfies Q10; M8-O dates owner-reported in-person approval to 27 November. | PARTIAL: learner follow-up plus Q11 authority/version/decision evidence and essential-check reconciliation outstanding; no later-change acceptance inferred. |
| 1.7.1 | Source/instructions and owner-reported 27 November demonstration available. | PARTIAL: reviewed version/checklist coverage unverified; actual file transfer/access and final handover record pending, due 1 December. |
| 1.7.2 | Current records/archive prepared; owner-reported zero-expenditure/no-obligation reconciliation complete, independently unverified. | PARTIAL: final reflection, actual transfer/off-device verification and authorized closure still outstanding, due 1 December. |

Current submission reconciliation: `Submission_Readiness_2026-11-30.md` covers all packages/Q01–Q12. `Cost_Reconciliation_2026-11-30.md` finalizes UGX 0 expenditure/contingency usage and no obligations on the owner declaration, with UGX 50,000 unspent allowance and no independent audit claim. The 27 November records remain historical. A 27 November demonstration/verbal approval is owner-reported; reviewed-version/authority evidence, actual transfer/access and authorized closure remain incomplete. The named closure draft stays under ignored `docs/local/`.

Publication boundary: this reconciliation is a public-documentation-only commit. The four local HTML/JavaScript changes remain outside it. Recorded 29/30 November browser results describe the hash-identified working copies, not the website source delivered by this documentation commit. They do not identify the stakeholder/learner-session versions or establish approval of later changes.

Final handover-review update: `Final_Checks_2026-11-30.md` records fresh source/static and persistent browser results, 44 passes per browser and 36 layout/root-text passes total, without expanding Q04/Q06/Q08 limits. Q10's original consent/counts/discrepancy/incomplete-answer evidence remains unchanged. `Final_Handover_Submission_Checklist_2026-11-30.md` separates prepared outputs, v6 retrieved-copy integrity, actual transfer/access, submission confirmation and authorized closure. Private backup metadata/paths and named accounts are not published.

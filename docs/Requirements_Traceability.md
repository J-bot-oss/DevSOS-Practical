# DevSOS requirements to test traceability

As of 27 November 2026. Baseline: `WBS.md`, `Schedule_Summary.md` and `Risk_Communication_Quality_Plan.md` (now committed as `c4b8cd5`). Website version includes CSS fix commit `4c5c3d5`, based on `a67cd1f`, plus the reviewed silent-lookup prose clarification. Tested source hashes identify the actual working copy in the QA evidence.

## Status definitions

- **PASS:** the stated requirement/check has supporting recorded results within the declared coverage.
- **PARTIAL:** some supporting work exists but completion criteria or coverage remain open.
- **FAIL:** an executed check did not meet its expected result and has no passing correction/retest.
- **NOT TESTED:** no actual trial of the stated scenario/platform occurred.
- **PENDING EXTERNAL REVIEW:** actual participant/reviewer input or decision is still required.

These statuses describe evidence, not percentage completion or approval. A passing structural/browser check is not proof that a troubleshooting procedure repairs a real machine.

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

## Q01–Q12 acceptance checks

| Requirement | WBS coverage | Tests / evidence and actual outcome | Status / remaining condition |
| --- | --- | --- | --- |
| Q01 Exactly Home, Troubleshooting Guides, About & Resources | 1.4.1–1.4.3 | M2 inventory; M4-P opens all three pages; one H1 per page; M4-A nine menu-navigation combinations pass. | PASS within local-browser scope. |
| Q02 Four distinct selected guides covering Git/Python/Node.js | 1.1.1; 1.5.1–1.5.4 | M2/M4-P four-article inventory; topics: Git unavailable, not a repository, Python unavailable, npm unavailable. This matrix records the current selected scope without claiming a retroactive 19 November approval. | PASS for inventory/selected scope; formal stakeholder review separate. |
| Q03 Explanation, cause, numbered steps, result check, sources | 1.3.2; 1.5.1–1.5.4 | M4-P checks required sections; four articles manually read. M4-D01 clarification supported by M3 output. | PASS for content structure, not technical recovery validation. |
| Q04 Accurate troubleshooting validated on suitable setups | 1.5.1–1.5.4 | M3 primary 30 PASS/1 environmental FAIL/9 NOT TESTED; separate local-clone retest 4 PASS. Original failure preserved. | PARTIAL: real installs/PATH/alias/version-manager/policy repair and other-platform trials remain untested. |
| Q05 Every internal link, selector and keyboard operation | 1.3.2; 1.4.2; 1.6.1 | M4-P local target inventory, all categories/guides/reset/fragments, skip link, real Tab/Enter/arrow events and focus/status; M4-A nine menu clicks and four guide selections pass. | PASS for recorded controls and destinations; no screen-reader claim. |
| Q06 Responsive layouts and browser compatibility | 1.3.1; 1.6.1 | M4-P nine normal page/width combinations pass per browser. M4-V initial-viewport screenshots inspected. M4-A original scaling failure retained; M4-R later passes all 36 page/width/root-text cases in Chrome/Edge. | PARTIAL: M4-D02 closed; native zoom and full long-document visual audit remain untested. |
| Q06 extra: 375px with root text 200% | 1.6.1 | M4-A/M4-R before: 503px document at 375px. M4-R after: 360px; root/H1 32px/64px unchanged in both browsers. | PASS after correction; M4-D02 closed. Original FAIL retained. |
| Q07 No accounts, backend, command execution, visitor personal data or tracking | 1.1.1; 1.4.1–1.4.3; 1.6.1 | Source read; M4-A no forms/storage/cookies/IndexedDB/service workers; zero external HTTP(S) page requests during local navigation and selector use. | PASS within that fresh-profile local session. External documentation sites have their own behaviour. |
| Q08 Working learning links and permitted content | 1.4.3; 1.6.1 | M4-L all 14 URLs HTTP 200; official links/source references present. No external fonts/UI packages/images are loaded by the website. | PARTIAL: reachability passed; independent complete content-permission provenance is not established. |
| Q09 Dated results, defect log, corrections and retests | 1.6.1 | M3 originals, M4 raw results, this matrix, dated summary and defect/retest log. | PARTIAL: M4-D02 closed; untested essential guide scenarios and other evidence gaps prevent complete ready-for-acceptance status. |
| Q10 Two consenting learners actually try a guide and provide feedback | 1.1.2; 1.6.2 | M4-T prepared; no completed trials or consent records supplied/found. | PENDING EXTERNAL REVIEW. |
| Q11 Representative's explicit dated decision on identified version | 1.6.2 | M4-T prepared; no actual role confirmation or decision supplied/found. | PENDING EXTERNAL REVIEW. |
| Q12 Demonstration, transfer, issue/cost records, lessons and archive index | 1.7.1–1.7.2 | Source/setup instructions exist; M4 index and local backup prepared. | PARTIAL: actual handover, final cost reconciliation, lessons/closure and external decision remain outstanding. |
| Additional coverage: native zoom, screen reader, physical phone/tablet | 1.6.1 | Explicit M4-A NOT TESTED cases. Headless CSS/text simulations are not these trials. | NOT TESTED. |

## All 18 WBS work packages

| Package | Requirement / current evidence | Status / outstanding work |
| --- | --- | --- |
| 1.1.1 | Three pages, four selected topics, exclusions and test mapping now recorded in M2 and this matrix. | PARTIAL: requirements target 19 November passed without a separate dated baseline requirements record found; do not backdate this matrix. |
| 1.1.2 | Stakeholder/learner arrangements; blank forms only. | PENDING EXTERNAL REVIEW: confirm willingness/authority, consent and availability. |
| 1.2.1 | WBS, schedule summary/local workbook, budget summary/local workbook exist. | PARTIAL: this QA task does not revalidate workbook formulas, resource estimates or baseline approval. |
| 1.2.2 | Dated progress update, tests, defects and limitations now available. | PARTIAL: no 24 November issued report/full daily monitoring history or reconciled actual costs established; 30 November report pending. |
| 1.2.3 | Repository checkpoints; private ignore rules; M4-B original and refreshed local snapshot/restore receipts. | PARTIAL: off-device copy and submission transfer pending; any later records need another snapshot. |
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
| 1.6.2 | Templates and planned 30 November review. | PENDING EXTERNAL REVIEW: actual two learner trials and representative decision needed by 1 December. |
| 1.7.1 | Source and local usage instructions available. | PARTIAL: actual demonstration/file transfer not recorded; due 1 December. |
| 1.7.2 | Evidence index/progress record/local backup prepared. | PARTIAL: final costs, lessons, archive reconciliation and closure not complete; due 1 December. |

Submission-preparation follow-up: `Submission_Readiness_2026-11-27.md` reconciles the final planned deliverables against every package/Q01–Q12. `Cost_Reconciliation_2026-11-27.md` records unsupported actual costs as unverified, not zero. `Demonstration_Checklist.md` and `Handover_Guide.md` are prepared instructions/templates; actual demonstration, transfer and acceptance remain pending. The named closure draft stays only under ignored `docs/local/`.

# DevSOS Project Schedule

The editable schedule is kept locally in `docs/local/DevSOS_Project_Schedule.xlsx`. It contains Project Schedule, Gantt Chart, Milestones and Progress Tracking sheets. The approved Markdown and Word WBS versions were compared before scheduling: all 18 work packages and their descriptions, outputs and completion criteria match.

## Baseline

- Project period: **18 November to 1 December 2026**, inclusive, 14 calendar days.
- Scope: three static website pages and four troubleshooting guides covering Git, Python and Node.js.
- Budget remains provisional at UGX 50,000, including UGX 15,000 contingency.
- All 18 WBS work packages are included with the approved codes and names.
- Baseline dates are fixed inputs. Linked dates recalculate from editable durations, predecessor IDs, dependency types and lags. Actual dates do not overwrite the baseline.

## Milestones

| Milestone | Baseline date |
| --- | --- |
| Project initiation | 18 November 2026 |
| Requirements gathering | 19 November 2026 |
| Project planning baseline | 21 November 2026 |
| Website design | 22 November 2026 |
| Development / implementation complete | 27 November 2026 |
| Testing and corrections complete | 29 November 2026 |
| User acceptance review | 30 November 2026 |
| Website demonstration/deployment | 1 December 2026 |
| Project closure and handover | 1 December 2026 |

The website-design milestone comes from the charter deliverables table. The acceptance review is planned for 30 November; the WBS allows feedback and the acceptance decision to be completed by 1 December. Unavailable participants or an outstanding decision remain incomplete work.

## Dependencies and parallel work

FS means finish-to-start, with the successor beginning the next calendar day at zero lag. SS means start-to-start. FF means finish-to-finish. Lags are calendar days.

Requirements lead to the planning baseline, then design. Home follows the page design; About & Resources follows Home. The four guides are drafted and checked in sequence from 23 to 26 November. The guides page runs from 23 to 27 November, overlapping content work; its FF dependency on the fourth guide includes one day for final integration. Testing starts after the completed guides page and About & Resources page. Stakeholder review follows testing and the early stakeholder arrangements. Handover follows review and repository preparation; closure runs alongside handover on 1 December.

Monitoring and repository maintenance run alongside delivery from 18 to 30 November. Calendar durations are elapsed time, not full days of exclusive effort. The proposed effort allowance is 61.75 hours, spread across baseline intervals for an indicative daily workload. Peak estimated workload is 6.35 hours per day. These are planning estimates, not recorded work or a guaranteed resource allocation.

## Progress and evidence

Progress reports are scheduled for **24 November 2026** and **30 November 2026**. These dates are proposed planning choices because the charter leaves the two dates to the detailed schedule. The report templates include package-level planned and actual progress, evidence, issues and corrective actions. Actual report dates and results are blank.

Planned progress uses estimated effort hours and elapsed baseline days; it is a planning approximation, not earned value or proof of completion. Overall actual report progress is calculated only when all 18 package percentages and evidence references have been entered. Progress variance is actual minus planned, in percentage points.

Actual starts, finishes, percentages, milestone completions, evidence, issues and corrective actions are blank. Current schedule statuses use a fixed reporting date of **19 November 2026**, which can be updated. A blank actual field means no result has been recorded. Finish variance is actual finish minus baseline finish; a positive value means late. The Gantt uses one row per work package, grouped under the seven main deliverables. Blue bars show the baseline; green overlays show recorded progress only when an actual start, percentage and evidence are present. Progress is converted to whole calendar-day equivalents, rounded up, and capped at the actual finish or reporting date. It is an approximation rather than a daily work record. Blue outlines retain the baseline span. Purple diamonds show baseline milestones and green circles show evidenced actual milestone dates; the actual marker replaces the baseline marker when both dates coincide. Activity beyond the 14-day timeline remains visible in dates and variances even though the chart ends on 1 December.

## Original open decisions

- Select the four specific guide topics during requirements gathering.
- Confirm the representative and at least two volunteer learners, their consent and review availability.
- Confirm whether the demonstration will be local or use free static hosting.
- Review the proposed effort estimates and the two report dates against actual availability.
- Preserve original dates if work is delayed; record actuals and follow-up actions rather than moving the baseline.

Sources for the original baseline: approved `docs/WBS.md`, matching local Word WBS, and Project Charter draft version 0.1 dated 18 November 2026. The baseline text above is planning context; the dated update below records later actual evidence separately.

## Actual evidence update on 27 November 2026

The original milestone dates remain unchanged. The existing local workbook is not modified/recalculated in this task; its last documented reporting date is 19 November. Use this section and `Progress_Update_2026-11-27.md` for the current evidence position, rather than treating the old workbook display as current actuals.

| Baseline target | Actual evidence and current status |
| --- | --- |
| Requirements record, 19 November | Current topics/scope/test mapping recorded by 27 November in `Requirements_Traceability.md`. Original complete dated requirements baseline not found; do not backdate the new record. |
| Planning baseline, 21 November | WBS committed 19 November; schedule/budget summaries committed 20 November. Full baseline approval, formula/resource and actual-cost reconciliation not asserted by this update. |
| Design, 22 November | Working foundation commit dated 25 November. Original wireframes/design-baseline record not found; target completion on 22 November is not evidenced. |
| Development, 27 November | Four written guides and persistent suite committed/pushed as `a67cd1f` on 27 November. Limited Windows guide validation completed the same date with recorded limitations. Full Q04 recovery/platform coverage remains partial. |
| Testing/corrections, 29 November | QA run 27 November: persistent suite passes Chrome/Edge, all 14 documentation URLs reachable; original enlarged-text failure retained, later corrected/retested as M4-D02 CLOSED/PASS; coverage gaps remain. Actual finish not recorded. |
| Review, 30 November | Blank forms prepared. Actual two consenting learner trials and confirmed representative decision remain PENDING EXTERNAL REVIEW, due by 1 December. |
| Demonstration, handover, closure, 1 December | Source/instructions/evidence index and local backup procedure prepared; actual transfer, final costs, lessons and closure still pending. |

The first progress report was due 24 November; no issued report was found. This update is dated 27 November and does not fill an earlier actual issue date. The next report remains due 30 November. Confirm participants now, retain M4-D02 passing regression evidence for the 29 November testing target, and retain all remaining external dependencies/open criteria at closure. No duration, percentage completion, effort actual, cost or participant reply has been invented.

The four topics are now selected and implemented: Git unavailable, not a Git repository, Python unavailable and npm unavailable. Participant arrangements and the final local-versus-hosted demonstration decision remain unconfirmed. A local demonstration is within scope; paid hosting is not required.

## Actual evidence update on 29 November 2026

Baseline dates and workbook actuals remain unchanged. `Progress_Update_2026-11-29.md` records new passing guide/browser/layout checks and owner-reported consultation feedback received. The expected private consultation folder is missing; source review and recommendation mapping are pending, and the interview date is unconfirmed. Consultation does not complete the planned 30 November acceptance review or the two learner trials; formal acceptance is pending. Testing coverage limitations remain, and no testing-finish actual date is asserted. The next scheduled progress report remains 30 November and closure remains due 1 December.

## Actual evidence update on 30 November 2026

Report 2 is prepared today as `Progress_Update_2026-11-30.md`; distribution is unrecorded. Original exports establish two consenting learner usability trials today (12/12 tasks completed; 10 independently, two assisted), with session-version/comprehension/record-handling follow-ups retained. Q10 is met; Q11 formal acceptance and combined WBS 1.6.2 completion remain pending. The prepared evaluation/consultation sources remain missing, actual costs unverified, and demonstration/transfer/closure/off-device copy outstanding. Baseline dates and original workbook actuals are preserved; no issued 24 November report, 29 November testing finish or completed handover is backdated. Current readiness: `Submission_Readiness_2026-11-30.md`.

Later owner confirmation documented today: in-person website demonstration/review and verbal approval are now reported. The actual event/decision date and reviewed version remain unconfirmed; do not assign the planned 30 November review date as an actual. Q11 is PARTIAL pending authority/date/version/decision evidence and essential-check disposition. File transfer, access, closure and off-device copy remain outstanding; baseline dates/actual workbook fields are unchanged.

Latest owner clarification recorded 30 November: actual demonstration/verbal approval occurred Friday 27 November, on the owner's account; this actual date is distinct from the unchanged planned 30 November review. Exact shown version and acceptance of later changes are not established. No spending/no unpaid obligations are owner-confirmed, with UGX 50,000 planned budget unspent and UGX 0 reported total cost; independent verification absent. Original workbook/baseline dates remain intact. Actual handover/access, off-device verification, submission and authorized closure remain outstanding.

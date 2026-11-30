# Learner evidence reconciliation

Prepared **30 November 2026**, for the unchanged 1 December submission. This is a new reconciliation from the original exports, not the missing prepared `DevSOS_Learner_Test_Evaluation_2026-11-30.md`. That exact Markdown file was not found in the workspace or the searched D: locations. No earlier evaluation was recreated or backdated.

## Sources and consent

Read the original Learner Usability Testing and Observer Testing Record Excel exports supplied on D:. Byte-identical private copies are under `evidence/2026-11-30-submission-reconciliation/learner-originals/`; original/copy SHA-256 values, cell extraction and calculations are saved alongside them. Originals remain unchanged. Both workbooks use `Form Responses 1`.

- Learner consent: `C2:C3` records agreement to voluntary participation and anonymous feedback for academic assessment. Observer `D2:D3` confirms consent for the two distinct participant codes.
- Actual test date: observer `C2:C3` records **30 November 2026** (Excel date serial 46356). Export submission timestamps are not substituted for the test date; their timezone was not established.
- Consent to participation and anonymous academic use is evidenced. Specific access/retention arrangements are not recorded in these exports and need clarification. Keep raw exports, exact timestamps and participant-level materials private; only this limited summary is public.

## Observer-based Q10 outcome

| Participant code | Completed | Independently | With assistance |
| --- | ---: | ---: | ---: |
| Learner 1 | 6/6 | 4/6 | 2/6 |
| Learner 2 | 6/6 | 6/6 | 0/6 |
| **Total** | **12/12** | **10/12** | **2/12** |

Observer task cells `F2:K3` govern observed assistance counts. Learner 1 needed assistance on tasks 2 and 3 (locating the repository-error guide and explaining its meaning); the observer recorded help locating steps. All other tasks were recorded independently. Completion is 100%; independent completion is 83.3% of tasks, not 100%. These are 12 tasks across two learners, not 12 participants.

**Q10 PASS for its stated criterion:** two distinct consenting learners tried selected guide tasks and provided feedback. Task content covers navigation, reading/comprehension, finding verification instructions, locating the Python guide and visiting an official resource. The exports do not establish that commands were run, repairs succeeded or all four guides were trialled. This result does not complete Q04 or grant Q11 acceptance.

## Discrepancies and follow-up

- **LRN-01:** Learner 1 self-reported all six tasks independently (`F3:K3`), whereas observer `G2:H2` records assistance. Preserve both originals; use observer counts for observed performance. The observer's difficulty field also says none; do not silently replace it. Aggregate counting is reconciled, but the reason for the differing accounts has not been established.
- **LRN-02:** Learner 1 supplied only `git rev-parse` in learner `M3`. Retain it as an incomplete answer for the guide's `git rev-parse --is-inside-work-tree` check; do not append the missing option to the response or treat it as demonstrated understanding/execution. Learner 2's answer includes the option. Existing guide text already contains the complete check and expected `true` result. A focused comprehension follow-up is pending; no additional command trial is invented.
- **LRN-03:** Neither export identifies the tested website commit/hash or any uncommitted changes. The observer setup cells `E2:E3` are blank; learner self-report identifies laptop/Chrome only, without versions, OS or viewport. The learner-session website version remains **UNVERIFIED**. Obtain a genuine session/version record if available; do not assign today's version retrospectively.
- **LRN-04:** Confirm who can access the private records and the applicable retention/deletion arrangements. Do not infer consent to publish raw exports or record audio/images from consent to anonymous assessment feedback.

The current automated-test source is identified separately by SHA-256 in the new QA results. Before today's status edits, four source hashes matched the 29 November run. The later status-only edits have their own retest/hash evidence. Neither establishes the learner-session version.

Learner responses were broadly positive, but the assisted tasks and incomplete answer remain limitations. No new feature or guide rewrite is justified solely by these records. Formal stakeholder authority/acceptance remains pending; consultation input is separate. See `Defect_Retest_Log.md`, `Progress_Update_2026-11-30.md` and `Submission_Readiness_2026-11-30.md`.

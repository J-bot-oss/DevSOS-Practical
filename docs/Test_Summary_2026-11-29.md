# DevSOS guide review and regression results

29 November 2026, Africa/Nairobi. Tested uncommitted working copy: only `website/guides.html` changed, adding a folder confirmation and stop instruction to the repository guide. Three pages/four guides retained; CSS, selector script and persistent test file unchanged. Exact source SHA-256 values and UTC run timestamps are in the new private results.

## Executed checks

Evidence: ignored `evidence/2026-11-29-guide-review-qa/`. Copied the existing evidence-only `retest.cjs` into this new folder; its `after` mode executes the unchanged persistent suite with additional layout checks inserted in memory. Prior evidence and harness remain unchanged.

| Command / check | Actual result |
| --- | --- |
| `node --check website/guides.js` | PASS, exit 0. |
| `node --check website/tests/check.cjs` | PASS, exit 0. |
| `git diff --check` | PASS, exit 0. |
| `node evidence/2026-11-29-guide-review-qa/retest.cjs after chrome` | PASS, exit 0: 44 persistent checks; Chrome 158.0.8127.37. |
| `node evidence/2026-11-29-guide-review-qa/retest.cjs after edge` | PASS, exit 0: 44 persistent checks; Edge 158.0.4370.45. |
| Additional layout cases in those runs | PASS: 18 per browser, 36 total. All three pages at 375/768/1366 CSS px, 900px viewport height, device scale 1, 100% and 200% root text; document width, H1 text rectangles and main bounds within viewport. |
| `& ./evidence/2026-11-29-guide-review-qa/folder-check.ps1` | PASS, exit 0: three cases in Windows PowerShell 7.6.9. Correct quoted/literal folder with spaces; missing path raises error and retains prior location; no `.git` metadata created. |

Persistent checks include the nine normal page/width combinations per browser, guide sections/platform labels, links, categories and all guide selections, keyboard/focus/status, fragment handling, JavaScript-off fallback, direct file opening and script exceptions. No new product regression found within those checks. Existing M4-D02 remains closed within recorded conditions.

## Failed attempts and limits

First sandbox attempts failed before browser checks: Chrome debugging endpoint unavailable; Edge loopback connection EACCES. Both had passed 12 static assertions. Preserve `sandbox-chrome-terminal.txt` and `sandbox-edge-terminal.txt`; these are environment failures, not browser passes. Successful reruns used local execution permission outside the sandbox with isolated temporary profiles. Edge reported a retained temporary profile at cleanup; no persistent user browser profile was used.

Browser captures show the genuine website at tested widths, but capture alone is not a complete visual audit. Root-text injection is not native toolbar zoom. Native zoom, screen readers, physical devices and exhaustive long-document visual inspection remain untested. The added access-error stop advice was not tested by inducing access denial; macOS/Linux folder checks were not run. No new install/PATH/alias/policy/version-manager repair, damaged metadata, remote clone or platform-validation claim is made. Prior evidence limitations remain in `Requirements_Traceability.md`.

The Chrome 375px/200% heading capture was visually inspected: the enlarged heading wraps within the viewport without clipping. This is one targeted visual check, not full-page inspection. SHA-256 comparison of all 67 pre-existing evidence files found zero changed or missing files; receipt: `original-evidence-integrity.json`. Syntax/whitespace exits are saved in `static-checks.json`.

External-link reachability, network/storage and complete content provenance were not rerun; 27 November observations remain historical. No learner trial, stakeholder acceptance or consultation-source review occurred. The prepared consultation folder is missing. Private evidence originals remain unchanged; new results describe this version only. No new guide screenshots or dependencies were added.

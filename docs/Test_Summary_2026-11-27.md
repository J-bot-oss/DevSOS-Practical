# DevSOS final website QA summary

27 November 2026, Africa/Nairobi. **QA preparation is complete for this run; release/acceptance readiness is incomplete.** M4-D02 is now CLOSED/PASS after a separate correction/retest. Coverage and external-review requirements remain incomplete. No participant results or approvals are implied.

Initial QA version: base `a67cd1f` plus the two silent-PowerShell-lookup prose clarifications in `website/guides.html`. No command, selector logic, page structure or styling changed in that initial run. The later CSS correction is commit `4c5c3d5`, with separate evidence under `evidence/2026-11-27-m4-d02-heading-retest/`. Tested-source SHA-256 values are in the local results files. Original Milestone 3 evidence and its manifest were verified unchanged before and after this work.

## Initial QA commands and actual results

Executed through the saved evidence-only runners:

```powershell
node evidence/2026-11-27-final-website-qa/qa_runner.cjs
node evidence/2026-11-27-final-website-qa/check_external_links.cjs
```

The runners' exact argv, outputs and UTC timestamps are in the evidence folder. Browser/network access used local execution permission outside the process sandbox; this did not alter the Windows account's privileges or system settings.

| Command / check | Actual result |
| --- | --- |
| `node --check website/guides.js` | Exit 0, passed. |
| `node --check website/tests/check.cjs` | Exit 0, passed. |
| `git diff --check` | Exit 0, passed for tracked changes at test time. |
| `node website/tests/check.cjs` | 44 checks passed, exit 0; Chrome 157.0.8103.80. |
| Same persistent command with child `DEVSOS_BROWSER` set to Edge executable | 44 checks passed, exit 0; Edge 158.0.4370.45. No persistent environment change. |
| Evidence-only extended Chrome run | The persistent assertions also passed. Additional recorded cases: 35 PASS, 1 FAIL, 3 NOT TESTED. These extra cases are not automatically part of the committed persistent suite. |
| HTTP GET audit of all distinct external hrefs | 14/14 returned HTTP 200 after redirects. Only URL, response/title metadata retained; private project evidence was not transmitted. |

Persistent assertions include page/guide inventory, local link/asset/fragment targets, categories, all guide choices, resets and known/unknown fragments, real keyboard events, focus/live status, direct file opening, JavaScript-off fallback and absence of uncaught script exceptions. Extra cases add nine actual navigation-menu click combinations and network/storage inspection.

## Layout, keyboard, scaling and visual inspection

- Both browsers passed the nine page/width geometry combinations: three pages at 375, 768 and 1366 CSS pixels, viewport height 900, device scale 1.
- Chrome viewport PNGs of all nine normal combinations were visually inspected: headings, initial navigation/text, notices and visible controls showed no overlap/clipping. These are initial-viewport screenshots, not an exhaustive visual inspection of the entire long Guides document. Whole-document width/control/block geometry was checked separately.
- Keyboard Tab/Enter/arrow-key selector tests passed in both persistent runs. Skip-to-main, visible outline, retained select focus and live status text passed. This is not screen-reader evidence.
- Root-font 200% simulation passed five of six page/width combinations (375 and 1366px). Guides at 375px failed: document width 503px; H1 clipped. See M4-D02 and its screenshot.
- CSS `zoom: 2` simulation at 1366px passed for all three pages. Neither CSS zoom nor root-font injection is native browser toolbar zoom.
- Native toolbar zoom, screen-reader use and physical-device testing are **NOT TESTED**. No such compatibility claim is made.

## Network, storage and source review

The fresh Chrome profile recorded 266 network events across the extended session and **zero external HTTP(S) page requests** during local page/selector use. All three pages had no cookies, local/session-storage entries, CacheStorage entries, IndexedDB databases, service workers or data-entry forms. The only page script is local `guides.js`; no account, backend, analytics or command-execution feature was found. This result excludes the separate external-documentation websites.

An automatic favicon request returned a local 404. No favicon is declared or required, so it is recorded as a nonessential observation rather than a broken content link. All explicit external documentation hrefs returned HTTP 200. Reachability does not verify legal/content-permission provenance or independently validate troubleshooting instructions.

## M4-D02 correction and recorded retest

The later retest reproduced 503px document width before the edit. Adding only `overflow-wrap: anywhere` to the H1 rule reduced the document to 360px within the 375px viewport in Chrome 157.0.8103.80 and Edge 158.0.4370.45. Root/H1 remained 32px/64px; no overflow was hidden. All three pages at 375/768/1366px and 100%/200% root text passed: 18 cases per browser, 36 total. The unchanged persistent suite reported 44 passes per after-fix browser; syntax/whitespace checks passed. Exact commands, hashes, original logs and 16 screenshots are in the retest folder. These previously recorded trials were verified during this documentation checkpoint; no new browser pass is inferred from a documentation edit.

## Defects, limits and next work

M4-D01 silent lookup clarification is corrected and regression checks passed. M4-D02 originally failed in this initial audit; it is now CLOSED/PASS after the separate correction/retest. The original failure remains preserved. Milestone 3's original sandbox clone failure and separate passing retest remain preserved, not erased.

Before ready-for-acceptance: retain M4-D02 regression coverage; make a documented decision on untested guide-platform/recovery coverage; finish remaining provenance/test coverage as appropriate; run actual consenting learner trials; obtain a real representative decision; finalize costs, demonstration/handover, lessons and closure. The 29 November test milestone and 1 December deadline remain unchanged.

See `Requirements_Traceability.md`, `Defect_Retest_Log.md`, `Evidence_Index.md` and `Progress_Update_2026-11-27.md`. Private originals remain ignored under `evidence/`. No participant result or acceptance is claimed by this summary.

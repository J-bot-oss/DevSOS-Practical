# DevSOS website

Milestone 2 completes the written content of four troubleshooting guides within the existing three-page HTML, CSS and vanilla JavaScript website. No installation or build step is required. Two consenting learner usability trials are recorded as of 30 November 2026; full platform troubleshooting trials and formal acceptance remain pending.

## Open locally

Open `index.html` in a browser. Relative page links, styles and the guide selector work directly from the filesystem.

Alternatively, from the project root, run:

```powershell
python -m http.server 8765 --bind 127.0.0.1 --directory website
```

Visit `http://127.0.0.1:8765/`. Stop the optional preview server with Ctrl+C. This is a local development server, not an application backend.

## Files and behaviour

- `index.html`: Home, project introduction and links to each guide entry.
- `guides.html`: Troubleshooting Guides, category/guide selectors and four entries.
- `about.html`: About & Resources, academic purpose, limitations and official documentation links.
- `styles.css`: shared typography, responsive layouts and keyboard focus styles.
- `guides.js`: category filtering, individual selection, result announcements and guide fragment links.
- `tests/check.cjs`: repeatable static and local browser checks using built-in Node.js modules; no external testing framework.

The four guides cover:

| Guide | Coverage |
| --- | --- |
| Git command not found / git is not recognized | Command lookup, installation/PATH checks, terminal restart and version verification. |
| fatal: not a git repository | Current-folder checks, finding the intended project, preserving existing work and conditional new-project initialization. |
| Python command not found / python is not recognized | Windows `python` / `py -3`, macOS/Linux `python3`, installation/alias checks and a tiny verification program. |
| npm command not found / npm is not recognized | Node/npm lookup and versions, installation/version-manager checks, and distinguishing the PowerShell script-policy error. |

Every guide contains error messages, a plain-language explanation, likely causes, numbered steps, verification commands with expected results, common mistakes and official documentation links. Platform differences are labelled. Expected output is explanatory, not a claimed test result. Source review does not establish complete troubleshooting validation on each platform.

Changing category resets the guide selector and shows all entries in that category. Selecting an individual guide shows that guide and updates its URL fragment without moving focus from the selector. Selecting All categories restores all four and clears a stale guide fragment. Direct guide links select, scroll to and focus the matching article. Unknown or cleared guide fragments restore the full view; the skip-to-main link preserves selection. Without JavaScript, all four guides remain readable and the inactive selector stays hidden. The live status reports the displayed guide count.

The site uses system fonts and local assets. It has no backend, accounts, analytics, personal-data forms, command execution or external UI framework.

## Milestone 2 verification on 25 November 2026

Run from the repository root with Node.js 22 or newer:

```powershell
node --check website/guides.js
node --check website/tests/check.cjs
node website/tests/check.cjs
git diff --check
```

The runner uses an isolated temporary browser profile and a temporary loopback HTTP server, then closes both. On Windows it finds Chrome or Edge at their usual installed locations; set `DEVSOS_BROWSER` to another Chrome/Edge executable path if needed. Without an available browser it explicitly skips browser checks, so static success alone is not a browser pass. Local socket/browser permissions may be needed in a restricted execution environment.

Results from this run:

- Both JavaScript syntax checks and the Git whitespace check passed.
- **44 automated static/browser checks passed** using Chrome 157.0.8103.80. The initial sandboxed attempt could not start the browser debugging endpoint; the successful run used local execution permission.
- Static checks covered local links/assets/fragments, unique IDs, page headings, exactly four articles and the required guide sections/platform labels.
- Browser geometry checks passed for all three pages at 375, 768 and 1366 CSS pixels with 900px viewport height and device scale factor 1, including wrapping of command blocks.
- All category filters, all individual guide selections, reset/address behaviour, known guide fragments, unknown-fragment fallback and direct filesystem filtering passed. An unknown-fragment stale-filter failure was corrected before the final passing run.
- Real Tab/Enter/arrow-key events passed for the skip link, visible focus outline and both native selects. Selection retained keyboard focus and updated the live status text.
- With JavaScript disabled, all four guides remained readable and the inactive selector was hidden. No uncaught JavaScript exceptions were observed during the final suite.
- Read-only command checks in the existing Windows PowerShell environment returned Git 2.50.1.windows.1, Python 3.14.0 for both `python` and `py -3`, Node v22.20.0, and npm 10.9.3 for both `npm` and `npm.cmd`. Both Python verification commands printed `Python is ready`. Git reported `true` for the existing project work tree. These confirm this machine's installed tools; they do not reproduce a missing installation or prove recovery steps.
- The guides' linked Git, Python, npm and PowerShell documentation was opened and reviewed. This was not a full external-link audit of every resource on the website.

Remaining: isolated missing-command/PATH/alias/version-manager/repository-recovery trials, macOS/Linux command trials, other-browser and physical-device checks, screen-reader testing, zoom/text scaling, full resource-link checks, learner trials, stakeholder acceptance and handover. No installation, PATH, execution-policy or existing repository metadata changes were made while checking the guides. No learner feedback or acceptance is claimed.

## Historical Milestone 1 verification on 23 November 2026

Checks used an isolated headless Chrome 157.0.8103.80 session with a temporary loopback HTTP server and browser automation. No testing dependencies were added to the project.

Passed:

- JavaScript syntax check with `node --check website/guides.js`.
- All three pages at 375, 768 and 1366 CSS pixels, with a 900px viewport height and device scale factor 1: no horizontal document overflow or controls/cards extending outside the viewport; one main heading and one current-page navigation link per page.
- Page-local fragment targets exist at each width.
- Initial four-entry view, all three category filters, each of the four individual guide selections and resetting to all categories.
- All distinct Home link destinations, including the four guide fragments; linked guide entries become visible and selected.
- Real Tab/Enter keyboard events expose the skip link and visible outline, move focus to main content and reach both selectors; arrow/Enter events operate the selectors and update the displayed entries.
- JavaScript disabled: all four entries remain visible, with the selector hidden.
- Direct filesystem opening of the Guides page: selector initializes with four visible entries.
- No uncaught JavaScript exceptions during those checks.
- Visual review of full-page Guides screenshots at all three widths: readable content and controls, with stacked mobile selector fields and no visible overlap.

Not verified: other browsers, physical mobile/tablet devices, screen-reader output, zoom/text-scaling behaviour, live external resource availability, technical guide accuracy, learner usability trials or stakeholder acceptance. These checks do not complete the project's full testing or acceptance milestone.

## Repeat the main checks

1. Open each page at 375, 768 and 1366px. Check navigation, headings, text wrapping and horizontal scrolling.
2. On Guides, choose each category and guide, then restore All categories. Confirm only matching entries appear and the result count changes.
3. Open all four guide links from Home. Confirm each opens the matching entry.
4. Reload Guides and use Tab, Enter and arrow keys to test the skip link, navigation, focus outlines and both selectors.
5. Disable JavaScript and reload Guides. Confirm all four entries remain readable.

Detailed guide writing and official-source review are now complete for Milestone 2. Full troubleshooting validation and acceptance work remain outstanding as described above. Planning and evidence documents have not been updated to claim completion.

## Current evidence update: 30 November 2026

The original learner/observer exports confirm 12/12 tasks completed, 10 independently and two with assistance. The observer results govern assistance counts; preserve Learner 1's differing self-report and incomplete verification answer. These were navigation/comprehension trials, not proof of command execution or repair. Their tested website version was not recorded. See `../docs/Learner_Evidence_Reconciliation_2026-11-30.md`. Earlier verification sections above remain historical. Current public status wording separates received learner feedback from pending formal acceptance.

This publication includes documentation only. The local HTML/JavaScript status edits and repository-folder clarification remain uncommitted. The 29/30 November test results identify those working copies by hash; they are not new results for the website files in this documentation commit. Formal stakeholder acceptance of later changes remains unestablished.

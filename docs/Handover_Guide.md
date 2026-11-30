# DevSOS website handover guide

Prepared 27 November 2026. Source checkpoint at preparation: `c4b8cd5` (includes heading fix `4c5c3d5` and guide clarification). This guide prepares a transfer; it does not establish that a recipient has received or accepted the site. Record the exact delivered version and any later changes during actual handover.

Current update, 30 November: use `Handover_Record_2026-11-30.md` and `Submission_Readiness_2026-11-30.md`. Q10 has two consenting learner trials, 12/12 completed, 10 independently and two assisted; session version unverified. The owner reports in-person demonstration/verbal approval on 27 November; exact shown version and formal Q11 evidence remain incomplete. Costs are finalized on the explicit owner declaration of UGX 0 expenditure/contingency usage and no outstanding obligations, not independently transaction-audited. Actual file transfer/access and authorized closure remain pending. Earlier dated paragraphs are historical; test-copy hashes/results are in `Test_Summary_2026-11-30.md`.

## Open the website

Latest owner clarification recorded 30 November: in-person review/verbal approval occurred Friday 27 November; exact shown version/features remain unknown and no later-change acceptance inferred. `Handover_Record_2026-11-30.md` separates the reported review from pending file transfer/access and formal Q11 evidence. No written sign-off supplied; do not fill feature-level checklist outcomes from the account.

Keep the complete `website/` folder together. Open `website/index.html` in a modern browser. The three HTML pages, `styles.css` and `guides.js` use relative paths; no build, framework installation, login or internet connection is required for local page content. External documentation links need internet access.

Optional preview from a PowerShell terminal in the project root (the folder containing `website/`):

```powershell
python -m http.server 8765 --bind 127.0.0.1 --directory website
```

Visit `http://127.0.0.1:8765/`. If the command name is unavailable but the installed Windows launcher works, use `py -3 -m http.server 8765 --bind 127.0.0.1 --directory website`. Python is optional for this preview; directly opening the HTML remains available. Use an unused port if needed, and stop the server with Ctrl+C. It is a local development preview, not an application backend or deployment.

## Navigate the features

- Home introduces DevSOS and links to the other pages and all four guide entries.
- Troubleshooting Guides covers Git command not found, fatal: not a git repository, Python command not found and npm command not found. Choose a technology category, then a guide; restore All categories to see all four. Direct guide links select the matching entry. Without JavaScript, all four remain readable and filtering is unavailable.
- About & Resources explains the academic purpose and limits and links to official documentation.
- Use Tab to move between links/controls, Enter to activate links, and the native select keys to change choices. A skip link moves to main content. The selector announces its displayed count through a status region; screen-reader behaviour itself has not been tested.
- Follow only the commands labelled for the relevant OS. The website does not run commands or inspect the computer. Expected output is not evidence that an untested repair procedure has succeeded.

## Run the persistent checks

From the project root, with Node.js 22 or newer:

```powershell
node --check website/guides.js
node --check website/tests/check.cjs
node website/tests/check.cjs
git diff --check
```

The suite uses built-in Node modules; no npm install is required. Git is needed only for the last whitespace command. Browser checks require an installed Chrome/Edge executable and permission to start an isolated headless browser and temporary loopback server. On Windows the runner checks the usual Chrome/Edge locations. Without a browser it prints a **SKIP**, so an exit code alone is not proof that browser checks ran. Read the output for the browser version and `44 checks passed.`

To select Edge in the current PowerShell session, preserve and restore any previous test-runner setting:

```powershell
$previousDevSOSBrowser = $env:DEVSOS_BROWSER
try {
    $env:DEVSOS_BROWSER = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
    node website/tests/check.cjs
} finally {
    $env:DEVSOS_BROWSER = $previousDevSOSBrowser
}
```

Use the actual installed executable path. This process-local test setting is not a Windows PATH or system-setting change. Record the command, exit code, actual browser version, pass/skip/failure output and date for any future run. Extra QA/retest harnesses under ignored evidence are separate from the committed persistent suite.

## Known evidence and limitations

Recorded 27 November results: persistent 44-check suite passed in Chrome 157 and Edge 158; 36 page/width/root-text cases passed after M4-D02; 14 external URLs were reachable during that audit. These are previous recorded runs, not a new handover demonstration or future compatibility guarantee. See `Test_Summary_2026-11-27.md` and `Defect_Retest_Log.md`.

Real installation/PATH/alias/version-manager/policy recovery, other-platform trials, native toolbar zoom, physical devices, screen readers and exhaustive long-page visual/provenance coverage remain limited or untested. Learner trials and stakeholder acceptance remain pending. Do not describe the project as fully validated or accepted.

## Transfer and maintenance

Final execution companion: `Final_Handover_Submission_Checklist_2026-11-30.md`. Owner-reported private cloud backup and independently verified retrieved-v6 checksum support backup status only; actual delivered file inventory, recipient access and institutional submission receipt remain separate. v6 predates later documents, so refresh and verify the latest archive/receipt before final transfer. Do not publish private storage paths, receipt metadata or cloud links.

Provide the complete `website/` folder plus this guide and the agreed repository-safe documentation. Keep private receipts, consent, feedback, named review records, raw terminal logs and local archives out of a public website/source handover. Share private assessment evidence only through an explicitly approved private channel. `Evidence_Index.md` records its local locations; Git does not contain those originals.

Use `Demonstration_Checklist.md` for actual demonstration/transfer. Record date, recipient role, version, files transferred, known issues and access confirmation privately. Do not infer handover from this document. If code/content changes, rerun affected tests, retain failures/retests and create a new versioned backup. Preserve original baseline dates and old evidence.

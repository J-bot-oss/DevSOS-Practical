# DevSOS website foundation

Milestone 1 provides three static pages built with HTML, CSS and vanilla JavaScript. No installation or build step is required.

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

The guide topics are Git command not found, fatal: not a git repository, Python command not found and npm command not found. Each entry has placeholders for an explanation, possible cause, numbered steps, result check, sources and validation. Detailed instructions are incomplete and **none of these guides is validated**.

Changing category resets the guide selector and shows all entries in that category. Selecting an individual guide shows that entry. Selecting All categories restores all four. Home links select and scroll to the matching entry. Without JavaScript, all four entries remain readable and the inactive selector stays hidden.

The site uses system fonts and local assets. It has no backend, accounts, analytics, personal-data forms, command execution or external UI framework.

## Local verification on 23 November 2026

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

Detailed guide writing, source checks, safe test setups and recorded validation remain future work. Planning and evidence documents have not been updated to claim completion.

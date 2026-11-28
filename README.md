# GAS Design Atlas

[Open the live template gallery](https://yashumani.github.io/gas-dashboard-designs/)

A static gallery of Google Apps Script designs. Browse six interactive examples, inspect their source, and install a template in a Google Sheet. All preview data is fictional.

| Template | What it does |
| --- | --- |
| [Revenue Pulse](templates/revenue-pulse/) | Track monthly revenue, operating margin, and performance against target. |
| [Project Board](templates/project-board/) | Follow work across three stages and filter the board by project owner. |
| [Inventory Monitor](templates/inventory-monitor/) | See units on hand, stock value, and the items that need reordering. |
| [Request Desk](templates/request-desk/) | Collect team requests with a validated form that writes to a Google Sheet. |
| [Budget Runway](templates/budget-runway/) | Compare spend with budget and explore each department’s remaining funds. |
| [Team Directory](templates/team-directory/) | Browse people by name, role, or team in a searchable staff directory. |

## Use a template

Open a folder in `templates/` and follow its README. Each example includes a complete `Code.gs` and `Index.html`. Run `setupTemplate` once in a Sheets-bound Apps Script project, then deploy as a web app. Choose access appropriate to the data. Static previews work with the embedded sample records. Deployed templates use the linked Sheet.

## Run the gallery locally

Double-click `index.html` to browse the gallery offline, including its source viewer and downloads. To serve it over HTTP, from the directory containing `index.html`, run `python -m http.server 8000` and open `http://localhost:8000`. The site uses plain HTML, CSS, and JavaScript. It has no build step or external runtime dependencies.

## Publish with GitHub Pages

For this repository layout, choose **Settings → Pages → Deploy from a branch → main → /(root)**. All links are relative and work under a repository subpath.

## Add a design

Create a folder under `templates/` containing its script, HTML, and installation notes. Add its entry to `catalog.js`, run `python package_templates.py` to refresh ZIP downloads and the offline source viewer. The gallery derives its cards and template details from the catalog.

[Google Apps Script HTML Service](https://developers.google.com/apps-script/guides/html) · [Web app deployments](https://developers.google.com/apps-script/guides/web)

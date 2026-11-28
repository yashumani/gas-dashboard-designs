# Budget Runway

Compare spend with budget and explore each department’s remaining funds.

## Install

1. Open a Google Sheet and choose **Extensions → Apps Script**. Use a separate bound script project for each template.
2. Replace the default Code.gs with the supplied Code.gs. Choose **Add a file → HTML**, name it **Index**, and paste the supplied Index.html. Save both files.
3. Select **setupTemplate** in the editor, click **Run**, and authorize it. Setup creates the **Atlas Budgets** worksheet and stores the spreadsheet ID in Script Properties. If that tab already contains data, setup validates the header row and preserves the records.
4. Choose **Deploy → New deployment → Web app**. For a first test choose **Execute as me** and limit access to **Only myself**. Open the deployment URL. For team use, choose the audience appropriate to your Sheet data.
5. Edit the worksheet and refresh the web app. To publish later code changes use **Deploy → Manage deployments → Edit → New version**.

## Sheet columns

Department | Budget | Spend

Budget and spend must be nonnegative numbers in USD. Remaining funds equal budget minus spend. The utilization bar stops at 100%; its label shows the full percentage for overspent departments.

## Local preview

Open Index.html in a modern browser to try the sample data. A deployed Apps Script web app uses google.script.run to load the linked Sheet.

[Google Apps Script web app documentation](https://developers.google.com/apps-script/guides/web)

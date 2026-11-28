# Revenue Pulse

Track monthly revenue, operating margin, and performance against target.

## Install

1. Open a Google Sheet and choose **Extensions → Apps Script**. Use a separate bound script project for each template.
2. Replace the default Code.gs with the supplied Code.gs. Choose **Add a file → HTML**, name it **Index**, and paste the supplied Index.html. Save both files.
3. Select **setupTemplate** in the editor, click **Run**, and authorize it. Setup creates the **Atlas Revenue** worksheet and stores the spreadsheet ID in Script Properties. If that tab already contains data, setup validates the header row and preserves the records.
4. Choose **Deploy → New deployment → Web app**. For a first test choose **Execute as me** and limit access to **Only myself**. Open the deployment URL. For team use, choose the audience appropriate to your Sheet data.
5. Edit the worksheet and refresh the web app. To publish later code changes use **Deploy → Manage deployments → Edit → New version**.

## Sheet columns

Month | Revenue | Target | Costs

Keep months in chronological order. Revenue, target, and costs must be nonnegative numbers in USD. The period selector uses the final rows in sheet order. Operating margin equals (revenue minus costs) divided by revenue.

## Local preview

Open Index.html in a modern browser to try the sample data. A deployed Apps Script web app uses google.script.run to load the linked Sheet.

[Google Apps Script web app documentation](https://developers.google.com/apps-script/guides/web)

const TITLE = 'Request Desk';
const TAB = 'Atlas Requests';
const HEADERS = ["Request ID","Submitted","Requester","Category","Summary"];
const SAMPLE_ROWS = [];

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle(TITLE)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// Run once from the editor of a Sheets-bound project.
function setupTemplate() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  if (!book) throw new Error('Open Extensions > Apps Script from the Google Sheet you want to use.');
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = book.getSheetByName(TAB) || book.insertSheet(TAB);
    if (sheet.getLastRow() === 0) {
      const initial = [HEADERS, ...SAMPLE_ROWS];
      sheet.getRange(1, 1, initial.length, HEADERS.length).setValues(initial);
      sheet.setFrozenRows(1);
    }
    checkHeaders_(sheet);
    PropertiesService.getScriptProperties().setProperty('ATLAS_SHEET_ID', book.getId());
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }
}

function checkHeaders_(sheet) {
  const actual = sheet.getRange(1, 1, 1, HEADERS.length).getDisplayValues()[0];
  if (!HEADERS.every((header, i) => actual[i] === header)) {
    throw new Error('Expected these headers in ' + TAB + ': ' + HEADERS.join(', '));
  }
}

function linkedSheet_() {
  const id = PropertiesService.getScriptProperties().getProperty('ATLAS_SHEET_ID');
  if (!id) throw new Error('Run setupTemplate in the bound Apps Script editor first.');
  const sheet = SpreadsheetApp.openById(id).getSheetByName(TAB);
  if (!sheet) throw new Error('Missing worksheet: ' + TAB);
  checkHeaders_(sheet);
  return sheet;
}

// Intake users can submit without reading anyone else's requests.
function getTemplateData() {
  linkedSheet_();
  return [];
}

function submitRequest(data) {
  if (!data || typeof data.id !== 'string' || !/^[0-9a-f-]{36}$/i.test(data.id)) {
    throw new Error('Invalid request identifier.');
  }
  const name = String(data.requester || '').trim();
  const summary = String(data.summary || '').trim();
  if (!name || name.length > 80 || summary.length < 5 || summary.length > 500 ||
      !['Access', 'Reporting', 'Operations', 'Other'].includes(data.category)) {
    throw new Error('Enter a valid name, category, and request summary.');
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = linkedSheet_();
    const lastRow = sheet.getLastRow();
    if (lastRow > 1 && sheet.getRange(2, 1, lastRow - 1, 1)
      .createTextFinder(data.id).matchEntireCell(true).findNext()) return data.id;
    // Prefix formula-like input so Sheets stores it as text.
    const plainText = value => /^[=+@-]/.test(value) ? "'" + value : value;
    sheet.appendRow([data.id, new Date(), plainText(name), data.category, plainText(summary)]);
    SpreadsheetApp.flush();
    return data.id;
  } finally {
    lock.releaseLock();
  }
}

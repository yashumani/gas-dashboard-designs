const TITLE = 'Revenue Pulse';
const TAB = 'Atlas Revenue';
const HEADERS = ["Month","Revenue","Target","Costs"];
const SAMPLE_ROWS = [
  [
    "Jan",
    38000,
    40000,
    29000
  ],
  [
    "Feb",
    46000,
    42000,
    33500
  ],
  [
    "Mar",
    42000,
    44000,
    31500
  ],
  [
    "Apr",
    58000,
    51000,
    38400
  ],
  [
    "May",
    55000,
    53500,
    39700
  ],
  [
    "Jun",
    69400,
    61000,
    46200
  ],
  [
    "Jul",
    63100,
    63000,
    45700
  ],
  [
    "Aug",
    76700,
    69700,
    52600
  ],
  [
    "Sep",
    70500,
    72500,
    52100
  ],
  [
    "Oct",
    83900,
    78500,
    59900
  ],
  [
    "Nov",
    80300,
    80000,
    58600
  ],
  [
    "Dec",
    96200,
    88000,
    65000
  ]
];
const NUMBER_COLUMNS = [1,2,3];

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

function getTemplateData() {
  const sheet = linkedSheet_();
  if (sheet.getLastRow() < 2) return [];
  const range = sheet.getRange(2, 1, sheet.getLastRow() - 1, HEADERS.length);
  const raw = range.getValues();
  const display = range.getDisplayValues();
  return raw.map((row, i) => {
    if (row.every(cell => cell === '')) return null;
    return row.map((value, j) => {
      if (!NUMBER_COLUMNS.includes(j)) return display[i][j];
      if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
        throw new Error('Expected a nonnegative number in "' + HEADERS[j] + '" on row ' + (i + 2) + '.');
      }
      return value;
    });
  }).filter(row => row !== null);
}

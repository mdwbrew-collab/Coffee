// Google Apps Script: adds one row to the Google Sheet this script is attached to,
// each time Bag Scan Brew Card logs a coffee.
// Open your Sheet, choose Extensions > Apps Script, paste this in, then deploy as a web app (see README).
// Your sheet's ID (the long text between /d/ and /edit in its address).
const SHEET_ID = "1FzNzRQ8BKlfpawrtc5mgmpESKV0kO0A21EvPVshgDAs";
const HEADERS = [
  "Date", "Coffee", "Roaster", "Origin", "Region", "Producer", "Process", "Variety", "Altitude",
  "Roast level", "Production roaster", "Flavor notes", "Method", "Coffee (g)", "Water (g)",
  "Ratio", "Temp", "Time", "Grind", "Encore setting", "Link"
];

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (!Array.isArray(data.row)) return ContentService.createTextOutput("no row");
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    }
    const row = data.row.slice(0, HEADERS.length).map(function (v) {
      return v === null || v === undefined ? "" : String(v).slice(0, 500);
    });
    sheet.appendRow(row);
    return ContentService.createTextOutput("ok");
  } catch (err) {
    return ContentService.createTextOutput("error: " + err.message);
  }
}

function doGet() {
  return ContentService.createTextOutput("Bag Scan log is running.");
}

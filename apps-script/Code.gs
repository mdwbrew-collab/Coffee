// Google Apps Script: adds one line to a Google Doc each time Bag Scan Brew Card logs a coffee.
// 1. Create a Google Doc, copy the ID from its address (the long part between /d/ and /edit).
// 2. Paste that ID below, then deploy this script as a web app (see README).
const DOC_ID = "PASTE_YOUR_DOC_ID_HERE";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const line = String(data.line || "").slice(0, 600);
    if (!line) return ContentService.createTextOutput("empty");
    DocumentApp.openById(DOC_ID).getBody().appendParagraph(line);
    return ContentService.createTextOutput("ok");
  } catch (err) {
    return ContentService.createTextOutput("error: " + err.message);
  }
}

function doGet() {
  return ContentService.createTextOutput("Bag Scan log is running.");
}

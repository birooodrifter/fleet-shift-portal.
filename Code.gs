/**
 * Google Apps Script backend for Fleet Shift Portal.
 * Deploy as Web App: Execute as "Me", Who has access: "Anyone".
 */
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);

    // Create headers automatically if sheet is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Timestamp", "Full Name", "ID / Iqama", "Mobile", "Zone", "Shift"]);
    }

    sheet.appendRow([
      new Date(),
      data.fullName || "",
      data.nationalId || "",
      data.mobile || "",
      data.zone || "",
      data.shift || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

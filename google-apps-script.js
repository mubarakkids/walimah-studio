const SHEET_NAME = "RSVP";

function doPost(request) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME)
    || SpreadsheetApp.getActiveSpreadsheet().insertSheet(SHEET_NAME);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Waktu",
      "ID Undangan",
      "Judul Undangan",
      "Nama",
      "Konfirmasi",
      "Jumlah Tamu",
      "Pesan"
    ]);
  }

  let payload = {};
  try {
    payload = JSON.parse(request.postData.contents);
  } catch (_) {
    payload = request.parameter || {};
  }

  sheet.appendRow([
    payload.submittedAt || new Date(),
    payload.invitationId || "",
    payload.invitationTitle || "",
    payload.name || "",
    payload.attendance || "",
    payload.guests || "",
    payload.message || ""
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * ============================================================================
 *  SHUBHO BIBAHO — GOOGLE SHEETS RSVP & SHARED ASHIRBAD WALL BACKEND
 * ============================================================================
 *  Setup (takes ~2 minutes, completely free):
 *   1. Create a new Google Sheet (e.g., "Medha & Amitava Wedding RSVPs").
 *   2. Go to Extensions -> Apps Script.
 *   3. Delete the sample code, paste this entire file, and press Save (Cmd+S).
 *   4. Click Deploy -> New deployment.
 *      - Click the gear icon next to "Select type" -> Web app.
 *      - Execute as: Me
 *      - Who has access: Anyone
 *      - Click Deploy -> Authorize access (allow your Google account).
 *   5. Copy the generated Web App URL (ends with /exec).
 *   6. Add it to Vercel -> Project Settings -> Environment Variables:
 *        Name:  GOOGLE_SHEETS_WEBAPP_URL
 *        Value: https://script.google.com/macros/s/....../exec
 *      (And add the same line to .env.local for local testing.)
 *   7. Redeploy in Vercel.
 *
 *  Moderation:
 *   - To hide a blessing from the public Ashirbad Wall without deleting the
 *     RSVP, change its "Show on Wall" cell from YES to NO.
 * ============================================================================
 */

var SHEET_NAME = "RSVPs";
var HEADERS = [
  "Timestamp",
  "Name",
  "Relation / City",
  "Status",
  "Guest Count",
  "Events",
  "Dining Preference",
  "Blessing",
  "Show on Wall",
  "Entry ID",
];

function getOrCreateSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/** Prevent Google Sheets formula injection when guests type =, +, -, or @ */
function sanitizeCell(value) {
  var str = String(value == null ? "" : value).trim();
  if (/^[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doGet() {
  try {
    var sheet = getOrCreateSheet();
    var lastRow = sheet.getLastRow();
    if (lastRow <= 1) {
      return jsonResponse({ ok: true, blessings: [] });
    }

    var values = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
    var blessings = [];

    // Return newest first; ONLY expose public Ashirbad Wall fields (no headcounts/dining)
    for (var i = values.length - 1; i >= 0; i--) {
      var row = values[i];
      var timestamp = row[0];
      var name = String(row[1] || "").trim();
      var relation = String(row[2] || "").trim();
      var blessing = String(row[7] || "").trim();
      var showOnWall = String(row[8] || "").trim().toUpperCase();
      var entryId = String(row[9] || "").trim() || "row-" + (i + 2);

      if (showOnWall === "YES" && blessing.length > 0 && name.length > 0) {
        var isoTime =
          timestamp instanceof Date
            ? timestamp.toISOString()
            : String(timestamp || "");

        blessings.push({
          id: entryId,
          author: name,
          relation: relation || "Wedding Guest",
          message: blessing,
          timestamp: isoTime,
        });

        if (blessings.length >= 100) break;
      }
    }

    return jsonResponse({ ok: true, blessings: blessings });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    var raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    var data = JSON.parse(raw);

    var name = sanitizeCell(data.name).slice(0, 120);
    if (!name) {
      return jsonResponse({ ok: false, error: "Name is required" });
    }

    var relation = sanitizeCell(data.relation || "Cherished Guest").slice(0, 120);
    var attending = data.attending === "blessing" ? "Sending Blessings" : "Attending";
    var guestCount =
      data.attending === "blessing"
        ? 0
        : Math.max(0, Math.min(20, Number(data.guestCount) || 1));
    var events = Array.isArray(data.events)
      ? sanitizeCell(data.events.join(", ")).slice(0, 300)
      : sanitizeCell(data.events || "").slice(0, 300);
    var dietary = sanitizeCell(data.dietary || "").slice(0, 120);
    var message = sanitizeCell(data.message || "").slice(0, 1000);
    var submittedAt = data.submittedAt ? String(data.submittedAt) : new Date().toISOString();
    var entryId = "rsvp-" + Date.now() + "-" + Math.floor(Math.random() * 1000);
    var showOnWall = message.length > 0 ? "YES" : "";

    var sheet = getOrCreateSheet();
    sheet.appendRow([
      submittedAt,
      name,
      relation,
      attending,
      guestCount,
      events,
      dietary,
      message,
      showOnWall,
      entryId,
    ]);

    return jsonResponse({
      ok: true,
      id: entryId,
      blessing: message
        ? {
            id: entryId,
            author: String(data.name || "").trim().slice(0, 120),
            relation: String(data.relation || "Wedding Guest").trim().slice(0, 120),
            message: String(data.message || "").trim().slice(0, 1000),
            timestamp: submittedAt,
          }
        : null,
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  } finally {
    try {
      lock.releaseLock();
    } catch (ignore) {}
  }
}

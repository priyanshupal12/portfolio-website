/**
 * Contact form → Google Sheet.
 *
 * Paste this whole file into the Apps Script editor of a Google Sheet (Extensions → Apps Script),
 * deploy it as a Web app, and put the Web app URL in `connect.googleSheetUrl` in src/data/profile.ts.
 * Step-by-step instructions are in README.md, under "Contact form → Google Sheet".
 *
 * Every message becomes one row: time, name, company, email, message, page.
 * If NOTIFY is true you also get an email for each new message.
 */

const SHEET_NAME = "Messages";
const NOTIFY = true; // email me when a message arrives
const NOTIFY_TO = ""; // where that email goes; empty = the Google account that owns this script
const MAX_PER_MINUTE = 20; // simple guard against someone flooding the form

const LIMITS = { name: 100, company: 150, email: 200, message: 5000, page: 300 };

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || "{}");

    // Bots fill every field, people never see this one: pretend it worked and drop it.
    if (data.website) return reply({ ok: true });

    const row = {};
    for (const key of Object.keys(LIMITS)) {
      row[key] = String(data[key] == null ? "" : data[key]).trim().slice(0, LIMITS[key]);
    }
    if (!row.name || !row.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.email)) {
      return reply({ ok: false, error: "Please fill in your name, a valid email and a message." });
    }

    const cache = CacheService.getScriptCache();
    const bucket = "count-" + Math.floor(Date.now() / 60000);
    const count = Number(cache.get(bucket) || 0);
    if (count >= MAX_PER_MINUTE) return reply({ ok: false, error: "Too many messages right now. Please try again in a minute." });
    cache.put(bucket, String(count + 1), 120);

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sheet = getSheet();
      sheet.appendRow([new Date(), safe(row.name), safe(row.company), safe(row.email), safe(row.message), safe(row.page)]);
    } finally {
      lock.releaseLock();
    }

    if (NOTIFY) {
      MailApp.sendEmail({
        to: NOTIFY_TO || Session.getEffectiveUser().getEmail(),
        replyTo: row.email,
        subject: "Portfolio message from " + row.name + (row.company ? " (" + row.company + ")" : ""),
        body: row.message + "\n\n" + row.name + (row.company ? ", " + row.company : "") + "\n" + row.email,
      });
    }

    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: "Something went wrong. Please email me instead." });
  }
}

/** Opening the Web app URL in a browser shows this, so you can check the deployment works. */
function doGet() {
  return reply({ ok: true, info: "Contact form endpoint is running. Messages are sent here with POST." });
}

function getSheet() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = book.getSheetByName(SHEET_NAME) || book.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Received", "Name", "Company", "Email", "Message", "Page"]);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, 6).setFontWeight("bold");
  }
  return sheet;
}

/** Stops a message like "=IMPORTXML(...)" from running as a formula in the sheet. */
function safe(value) {
  return /^[=+\-@\t\r]/.test(value) ? "'" + value : value;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Try it from the editor before deploying: pick "testPost" in the function list and press Run.
 * A test row should appear in the "Messages" tab (and an email, if NOTIFY is true).
 */
function testPost() {
  const res = doPost({
    postData: {
      contents: JSON.stringify({
        name: "Test from editor",
        company: "Portfolio",
        email: "test@example.com",
        message: "If you can read this in the sheet, the script works.",
        page: "Apps Script editor",
      }),
    },
  });
  Logger.log(res.getContent());
}

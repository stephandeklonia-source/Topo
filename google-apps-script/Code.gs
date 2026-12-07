/**
 * TopoQuiz online scoreboard.
 *
 * Paste this file into Extensions > Apps Script of a Google Sheet and deploy it
 * as a web app (Execute as: Me, Who has access: Anyone). See README.md.
 *
 * GET  ?period=YYYY-MM-DD  -> { ok: true, scores: [...] } for that test period
 * POST JSON score          -> { ok: true }
 */

var SHEET_NAME = 'Scores';
var HEADERS = ['id', 'datum', 'periode', 'naam', 'onderwerpId', 'onderwerp',
  'goed', 'totaal', 'meerkeuze', 'galgje', 'typen', 'tijdMs', 'vragenPerRonde'];
var MAX_RETURNED = 500;

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    // Keep id, date and period as plain text so Sheets does not turn them into dates.
    sheet.getRange('A:C').setNumberFormat('@');
  }
  return sheet;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function asText_(value, tz) {
  if (value instanceof Date) return Utilities.formatDate(value, tz, 'yyyy-MM-dd');
  return String(value);
}

function doGet(e) {
  var period = String((e && e.parameter && e.parameter.period) || '');
  var sheet = getSheet_();
  var tz = SpreadsheetApp.getActiveSpreadsheet().getSpreadsheetTimeZone();
  var rows = sheet.getDataRange().getValues().slice(1);
  var scores = [];
  for (var i = rows.length - 1; i >= 0 && scores.length < MAX_RETURNED; i--) {
    var r = rows[i];
    if (asText_(r[2], tz) !== period) continue;
    scores.push({
      id: String(r[0]),
      date: r[1] instanceof Date ? r[1].toISOString() : String(r[1]),
      period: period,
      name: String(r[3]).replace(/^'/, ''),
      topicId: String(r[4]),
      topicTitle: String(r[5]),
      correct: Number(r[6]),
      total: Number(r[7]),
      mc: Number(r[8]),
      hang: Number(r[9]),
      type: Number(r[10]),
      time: Number(r[11]),
      n: Number(r[12])
    });
  }
  return json_({ ok: true, scores: scores });
}

function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    var name = String(d.name || '').trim().slice(0, 24);
    var n = Number(d.n), correct = Number(d.correct), total = Number(d.total);
    var mc = Number(d.mc), hang = Number(d.hang), type = Number(d.type), time = Number(d.time);
    var period = String(d.period || '');
    var valid = name &&
      /^[\w.-]{5,40}$/.test(String(d.id || '')) &&
      /^(\d{4}-\d{2}-\d{2}|zomer)$/.test(period) &&
      [5, 8, 10].indexOf(n) >= 0 && total === n * 3 &&
      [mc, hang, type].every(function (x) { return x >= 0 && x <= n && Math.floor(x) === x; }) &&
      correct === mc + hang + type &&
      time > 0 && time < 3 * 3600 * 1000;
    if (!valid) return json_({ ok: false, error: 'invalid' });

    // Never let a name be read as a formula.
    if (/^[=+\-@]/.test(name)) name = "'" + name;

    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      var sheet = getSheet_();
      // Ignore a score that was already sent (e.g. a retry after a network error).
      var last = sheet.getLastRow();
      if (last > 1) {
        var ids = sheet.getRange(Math.max(2, last - 300), 1, Math.min(301, last - 1), 1).getValues();
        for (var i = 0; i < ids.length; i++) {
          if (String(ids[i][0]) === String(d.id)) return json_({ ok: true, duplicate: true });
        }
      }
      sheet.appendRow([String(d.id), new Date().toISOString(), period, name,
        String(d.topicId || '').slice(0, 40), String(d.topicTitle || '').slice(0, 60),
        correct, total, mc, hang, type, Math.round(time), n]);
    } finally {
      lock.releaseLock();
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

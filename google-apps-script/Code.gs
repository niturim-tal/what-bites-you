/**
 * Google Apps Script — מקבל אוטומטית את תוצאות האבחון ונתוני המחקר מהאפליקציה "מה עוקץ אותך?"
 * וכותב אותם לגיליון Google Sheets נפרד.
 *
 * הוראות הגדרה מהירות (פעם אחת בלבד):
 * 1. צרו גיליון Google Sheets חדש (למשל: "מה עוקץ אותך - נתוני אבחון ומחקר").
 * 2. בתפריט העליון לחצו על: תוספים (Extensions) -> Apps Script.
 * 3. מחקו את הקוד הקיים והדביקו את כל הקובץ הזה.
 * 4. לחצו על שמירה, ואז: Deploy -> New deployment -> Select type: Web app.
 * 5. הגדירו:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 6. לחצו Deploy, אשרו הרשאות, והעתיקו את כתובת ה-Web App URL.
 * 7. הדביקו את הכתובת בקובץ src/config/sheetsConfig.js (או במשתנה VITE_GOOGLE_SHEETS_WEBHOOK_URL).
 */

const SHEET_NAME = 'תוצאות אבחון ומחקר';

const HEADERS = [
  'מזהה אבחון',
  'תאריך ושעה (שעון ישראל)',
  'מזיק מוביל (מקום 1)',
  'אחוז התאמה (%)',
  'ניקוד גולמי (מקום 1)',
  'דירוג סופי מלא (כל 7 המזיקים)',
  'קבוצת גיל (מחקר)',
  'מיקום בארץ (מחקר)',
  'רמת ביטחון נמוכה',
  'סטטוס רשומה',
  'תאריך עדכון אחרון (ISO)',
];

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
    sheet.setRightToLeft(true);
  }
  return sheet;
}

function findRowByDiagnosisId(sheet, diagnosisId) {
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1 || !diagnosisId) return -1;
  const ids = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
  for (let i = ids.length - 1; i >= 0; i--) {
    if (String(ids[i][0]) === String(diagnosisId)) {
      return i + 2;
    }
  }
  return -1;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    const rawBody = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(rawBody);
    const sheet = getOrCreateSheet();

    const research = data.research || {};
    const statusLabel =
      data.eventType === 'research_updated'
        ? 'אבחון + נתוני מחקר'
        : 'אבחון הושלם';

    const rowValues = [
      data.diagnosisId || '',
      data.diagnosedAtLocal || data.timestampIso || new Date().toISOString(),
      data.topPestName || '',
      data.topPestMatchPercent != null ? data.topPestMatchPercent : '',
      data.topPestRawScore != null ? data.topPestRawScore : '',
      data.fullRankingSummary || '',
      research.ageGroup || '',
      research.region || '',
      data.isLowConfidence ? 'כן' : 'לא',
      statusLabel,
      new Date().toISOString(),
    ];

    const existingRow = findRowByDiagnosisId(sheet, data.diagnosisId);
    if (existingRow > 0) {
      sheet.getRange(existingRow, 1, 1, rowValues.length).setValues([rowValues]);
    } else {
      sheet.appendRow(rowValues);
    }

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, updated: existingRow > 0 })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ status: 'ok', service: 'what-bites-you-sheets-sync' })
  ).setMimeType(ContentService.MimeType.JSON);
}

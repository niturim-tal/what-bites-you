/**
 * הגדרות חיבור לגיליון Google Sheets נפרד לאיסוף אוטומטי של תוצאות האבחון ונתוני המחקר.
 *
 * כיצד מחברים?
 * 1. פותחים גיליון Google Sheets חדש.
 * 2. תפריט "תוספים" (Extensions) -> "Apps Script" -> מדביקים את הקוד מהקובץ google-apps-script/Code.gs.
 * 3. לוחצים Deploy -> New deployment -> Web app (Execute as: Me, Who has access: Anyone).
 * 4. מדביקים כאן את כתובת ה-Web App (או מגדירים במשתנה הסביבה VITE_GOOGLE_SHEETS_WEBHOOK_URL).
 */
const DEFAULT_GOOGLE_SHEETS_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbwnXgPY1NM7K6UZdW4xXsSp0PmVuZ8RlkvFuo9cAVcZpaCHhQ38Hudos85SXcmZFhzh/exec';

export const GOOGLE_SHEETS_WEBHOOK_URL =
  import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK_URL ||
  DEFAULT_GOOGLE_SHEETS_WEBHOOK_URL;

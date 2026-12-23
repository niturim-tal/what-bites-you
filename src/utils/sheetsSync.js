import { GOOGLE_SHEETS_WEBHOOK_URL } from '../config/sheetsConfig';
import { AGE_GROUPS, ISRAEL_REGIONS } from '../data/recommendations';

const LOCAL_LOG_STORAGE_KEY = 'what_bites_you_sheet_submissions';

/**
 * מייצר מזהה ייחודי לאבחון כדי לאפשר עדכון של אותה שורה בגיליון
 * כאשר המשתמש מוסיף את תשובות המחקר (גיל ומיקום) לאחר קבלת התוצאה.
 */
export function createDiagnosisId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `diag_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * מעצב תאריך ושעה קריאים לפי שעון ישראל
 */
function formatIsraelTimestamp(date) {
  try {
    return new Intl.DateTimeFormat('he-IL', {
      timeZone: 'Asia/Jerusalem',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(date);
  } catch {
    return date.toLocaleString('he-IL');
  }
}

/**
 * בונה את רשומת הנתונים המובנית לשליחה לגיליון Google Sheets:
 * 1. תאריך ושעת ביצוע האבחון
 * 2. הדירוג הסופי של המזיקים
 * 3. התשובות לשאלות המחקר (גיל ומיקום)
 */
export function buildSheetPayload({
  diagnosisId,
  diagnosedAt,
  results,
  researchProfile,
  eventType = 'diagnosis_completed',
}) {
  const dateObj = diagnosedAt instanceof Date ? diagnosedAt : new Date();
  const { topResult, rankedPests, isLowConfidence } = results;

  const ageLabel =
    AGE_GROUPS.find((a) => a.id === researchProfile?.ageGroup)?.label || '';
  const regionLabel =
    ISRAEL_REGIONS.find((r) => r.id === researchProfile?.region)?.label || '';

  const rankings = rankedPests.map((item, idx) => ({
    rank: idx + 1,
    pestId: item.pest.id,
    pestName: item.pest.name,
    matchPercent: item.matchPercent,
    rawScore: item.rawScore,
  }));

  const fullRankingSummary = rankings
    .map(
      (r) =>
        `${r.rank}. ${r.pestName} (${r.matchPercent}%, ${
          r.rawScore > 0 ? `+${r.rawScore}` : r.rawScore
        } נק׳)`
    )
    .join(' | ');

  return {
    diagnosisId,
    eventType,
    timestampIso: dateObj.toISOString(),
    diagnosedAtLocal: formatIsraelTimestamp(dateObj),
    topPestId: topResult.pest.id,
    topPestName: topResult.pest.name,
    topPestMatchPercent: topResult.matchPercent,
    topPestRawScore: topResult.rawScore,
    isLowConfidence: Boolean(isLowConfidence),
    fullRankingSummary,
    rankings,
    research: {
      ageGroupId: researchProfile?.ageGroup || '',
      ageGroup: ageLabel,
      regionId: researchProfile?.region || '',
      region: regionLabel,
    },
  };
}

function saveLocalAuditCopy(payload, syncStatus) {
  try {
    const existing = JSON.parse(
      localStorage.getItem(LOCAL_LOG_STORAGE_KEY) || '[]'
    );
    const idx = existing.findIndex(
      (item) => item.diagnosisId === payload.diagnosisId
    );
    const record = {
      ...payload,
      syncStatus,
      updatedAtIso: new Date().toISOString(),
    };
    if (idx >= 0) {
      existing[idx] = record;
    } else {
      existing.push(record);
    }
    localStorage.setItem(
      LOCAL_LOG_STORAGE_KEY,
      JSON.stringify(existing.slice(-100))
    );
  } catch {
    // התעלמות שקטה במידה והדפדפן חוסם localStorage
  }
}

/**
 * שולח אוטומטית את תוצאות האבחון ונתוני המחקר לגיליון Google Sheets דרך Web App (Apps Script).
 * משתמש ב-method: 'POST', mode: 'no-cors' ו-Content-Type: 'text/plain' כדי למנוע חסימת CORS מול Google.
 */
export async function syncDiagnosisToGoogleSheet(params) {
  const payload = buildSheetPayload(params);
  const webhookUrl = String(GOOGLE_SHEETS_WEBHOOK_URL || '')
    .trim()
    .replace(/^['"]|['"]$/g, '');

  if (typeof window !== 'undefined') {
    window.__WHAT_BITES_YOU_LAST_SYNC__ = payload;
  }

  if (!webhookUrl) {
    saveLocalAuditCopy(payload, 'not_configured');
    if (typeof window !== 'undefined') {
      window.__WHAT_BITES_YOU_SYNC_STATUS__ = {
        configured: false,
        status: 'not_configured',
        eventType: payload.eventType,
      };
    }
    console.warn(
      '[WhatBitesYou][SheetsSync] VITE_GOOGLE_SHEETS_WEBHOOK_URL is empty at build time; skipped remote POST.'
    );
    return { status: 'not_configured', payload };
  }

  try {
    await fetch(webhookUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain',
      },
      body: JSON.stringify(payload),
    });

    saveLocalAuditCopy(payload, 'sent');
    if (typeof window !== 'undefined') {
      window.__WHAT_BITES_YOU_SYNC_STATUS__ = {
        configured: true,
        status: 'sent',
        eventType: payload.eventType,
      };
    }
    console.info(
      `[WhatBitesYou][SheetsSync] Sent (${payload.eventType}) for diagnosis ${payload.diagnosisId}`
    );
    return { status: 'sent', payload };
  } catch (error) {
    saveLocalAuditCopy(payload, 'failed');
    if (typeof window !== 'undefined') {
      window.__WHAT_BITES_YOU_SYNC_STATUS__ = {
        configured: true,
        status: 'failed',
        eventType: payload.eventType,
        error: String(error),
      };
    }
    console.error('[WhatBitesYou][SheetsSync] Failed to send:', error);
    return { status: 'failed', payload, error };
  }
}

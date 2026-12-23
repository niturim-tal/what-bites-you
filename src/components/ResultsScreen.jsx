import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BarChart3,
  Bug,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FlaskConical,
  HeartPulse,
  HelpCircle,
  Info,
  MapPin,
  MessageCircle,
  Microscope,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  AGE_GROUPS,
  ISRAEL_REGIONS,
  PEST_RECOMMENDATIONS,
  UNIVERSAL_SOLUTIONS,
  buildWhatsAppUrl,
  getContextualResearchInsight,
} from '../data/recommendations';
import {
  createDiagnosisId,
  syncDiagnosisToGoogleSheet,
} from '../utils/sheetsSync';

function CompactResearchBar({ researchProfile, onSaveProfile }) {
  const [ageGroup, setAgeGroup] = useState(researchProfile?.ageGroup || '');
  const [region, setRegion] = useState(researchProfile?.region || '');
  const [status, setStatus] = useState('open'); // 'open' | 'submitted'

  const hasAnyValue = Boolean(ageGroup || region);
  const regionLabel = ISRAEL_REGIONS.find((r) => r.id === region)?.label || '';
  const ageLabel = AGE_GROUPS.find((a) => a.id === ageGroup)?.label || '';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!hasAnyValue) return;
    onSaveProfile({ ageGroup, region });
    setStatus('submitted');
  };

  if (status === 'submitted') {
    const parts = [regionLabel && `אזור: ${regionLabel}`, ageLabel && `גיל: ${ageLabel}`].filter(Boolean);
    return (
      <section className="rounded-2xl bg-emerald-50/90 border border-emerald-200 px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs text-emerald-950">
        <div className="flex items-center gap-2 min-w-0">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          <span className="font-bold truncate">
            תודה! ההמלצות עודכנו ({parts.join(' • ')})
          </span>
        </div>
        <button
          type="button"
          onClick={() => setStatus('open')}
          className="font-bold text-emerald-800 hover:text-emerald-950 underline shrink-0"
        >
          ערוך
        </button>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="research-bar-heading"
      className="rounded-2xl bg-white border border-brand-200/80 p-3.5 shadow-sm space-y-2.5"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-extrabold text-brand-900">
          <FlaskConical className="h-3.5 w-3.5 text-brand-700 shrink-0" />
          <h2 id="research-bar-heading">דיוק המלצות ומחקר אנונימי</h2>
        </div>
        <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-bold text-brand-700">
          רשות
        </span>
      </div>

      <p className="text-xs text-slate-600 leading-snug">
        לפני הפתרונות — בחירת אזור וגיל (ללא פרטים מזהים) מסייעת למחקר המדעי
        ולדיוק ההמלצות עבורך:
      </p>

      <form onSubmit={handleSubmit} className="space-y-2">
        <div className="grid grid-cols-2 gap-2">
          <select
            aria-label="אזור בארץ"
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold text-slate-800 focus:border-brand-600 focus:bg-white focus:outline-none"
          >
            <option value="">אזור בארץ...</option>
            {ISRAEL_REGIONS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>

          <select
            aria-label="קבוצת גיל"
            value={ageGroup}
            onChange={(e) => setAgeGroup(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold text-slate-800 focus:border-brand-600 focus:bg-white focus:outline-none"
          >
            <option value="">קבוצת גיל...</option>
            {AGE_GROUPS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        {hasAnyValue && (
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-700 px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-brand-800 active:scale-[0.99] transition-all"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>שמור ודייק את ההמלצות</span>
          </button>
        )}
      </form>
    </section>
  );
}

function CompactProductCard({ product }) {
  return (
    <article className="w-full rounded-2xl bg-white border border-slate-200/90 p-3 shadow-sm hover:border-brand-300 transition-colors flex flex-col justify-between gap-2.5">
      <div className="space-y-1">
        <span className="inline-block rounded-md bg-brand-50 px-2 py-0.5 text-[11px] font-bold text-brand-800">
          {product.badge}
        </span>
        <h3 className="text-sm font-extrabold text-slate-900 leading-snug">
          {product.name}
        </h3>
        <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
          {product.description}
        </p>
      </div>

      <a
        href={product.url}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-700 px-3 py-2 text-xs font-bold text-white hover:bg-brand-800 active:scale-[0.99] transition-all"
      >
        <span>לרכישה ופרטים</span>
        <ExternalLink className="h-3.5 w-3.5 shrink-0" />
      </a>
    </article>
  );
}

function AlternativePestRow({ item }) {
  const [expanded, setExpanded] = useState(false);
  const { pest, matchPercent } = item;

  return (
    <article className="rounded-xl bg-white border border-amber-200/80 overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="w-full p-3 flex items-center justify-between gap-3 text-right hover:bg-amber-50/40 transition-colors"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src={pest.image}
            alt={pest.name}
            className="h-11 w-11 rounded-lg object-cover border border-slate-200 shrink-0"
          />
          <div className="min-w-0">
            <h3 className="text-sm font-extrabold text-slate-900 truncate">
              {pest.name}
            </h3>
            <p className="text-xs text-slate-500 truncate">
              {pest.shortTagline}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-extrabold text-amber-900">
            {matchPercent}%
          </span>
          {expanded ? (
            <ChevronUp className="h-4 w-4 text-slate-400" />
          ) : (
            <ChevronDown className="h-4 w-4 text-slate-400" />
          )}
        </div>
      </button>

      {expanded && (
        <div className="border-t border-amber-100 bg-amber-50/25 px-3.5 py-3 space-y-2 text-xs text-slate-700">
          <p className="leading-relaxed">
            <strong className="text-slate-900">מאפיינים: </strong>
            {pest.behavior}
          </p>
          <p className="leading-relaxed">
            <strong className="text-slate-900">העקיצה: </strong>
            {pest.biteCharacteristics}
          </p>
        </div>
      )}
    </article>
  );
}

export default function ResultsScreen({
  results,
  diagnosisId,
  diagnosedAt,
  onRestart,
  onEditLast,
}) {
  const [showPestDetails, setShowPestDetails] = useState(false);
  const [showAllScores, setShowAllScores] = useState(false);
  const [researchProfile, setResearchProfile] = useState(null);
  const fallbackIdRef = useRef(diagnosisId || createDiagnosisId());
  const fallbackDateRef = useRef(diagnosedAt || new Date());
  const lastSyncedKeyRef = useRef('');

  const effectiveDiagnosisId = diagnosisId || fallbackIdRef.current;
  const effectiveDiagnosedAt = diagnosedAt || fallbackDateRef.current;

  const { topResult, closeAlternatives, rankedPests, isLowConfidence } = results;
  const { pest, matchPercent } = topResult;

  const rankingSignature = useMemo(
    () =>
      rankedPests
        .map((item) => `${item.pest.id}:${item.matchPercent}:${item.rawScore}`)
        .join('|'),
    [rankedPests]
  );

  // שליחה אוטומטית לגיליון Google Sheets בעת הצגת התוצאות ובעת עדכון נתוני המחקר
  useEffect(() => {
    const profileKey = researchProfile
      ? `${researchProfile.ageGroup || ''}:${researchProfile.region || ''}`
      : '';
    const syncKey = `${effectiveDiagnosisId}::${rankingSignature}::${profileKey}`;
    if (lastSyncedKeyRef.current === syncKey) return;
    lastSyncedKeyRef.current = syncKey;

    syncDiagnosisToGoogleSheet({
      diagnosisId: effectiveDiagnosisId,
      diagnosedAt: effectiveDiagnosedAt,
      results,
      researchProfile,
      eventType: researchProfile ? 'research_updated' : 'diagnosis_completed',
    });
  }, [
    effectiveDiagnosisId,
    effectiveDiagnosedAt,
    rankingSignature,
    results,
    researchProfile,
  ]);

  const recommendation = PEST_RECOMMENDATIONS[pest.id];

  const contextualInsight = useMemo(
    () => getContextualResearchInsight(pest.id, researchProfile),
    [pest.id, researchProfile]
  );

  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(pest.name, contextualInsight?.regionLabel || ''),
    [pest.name, contextualInsight]
  );

  return (
    <div className="animate-fade-slide-in space-y-4">
      {/* 1. הצגת הגיבור — המזיק שזוהה במקום הראשון בראש העמוד */}
      <section className="overflow-hidden rounded-3xl bg-white border border-slate-200/90 shadow-md shadow-slate-200/60">
        {/* תמונת הגיבור עם כותרת ואחוז התאמה במבט ראשון */}
        <div className="relative bg-slate-100">
          <img
            src={pest.image}
            alt={pest.name}
            className="h-44 sm:h-56 w-full object-cover"
          />
          <div className="absolute inset-x-0 top-0 p-3 flex items-center justify-between gap-2 bg-gradient-to-b from-slate-950/65 to-transparent">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-700/95 px-3 py-1 text-xs font-extrabold text-white shadow-sm">
              <Award className="h-3.5 w-3.5 text-brand-200" />
              <span>התאמה מובילה (#1)</span>
            </span>
            <span className="inline-flex items-center rounded-full bg-white/95 px-3 py-1 text-xs font-extrabold text-brand-900 shadow-sm">
              {matchPercent}% התאמה
            </span>
          </div>

          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-transparent px-4 pb-3.5 pt-8 text-white">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              {pest.name}
            </h1>
            <p
              dir="ltr"
              className="text-xs text-slate-200 italic font-medium text-right mt-0.5"
            >
              {pest.scientificName}
            </p>
          </div>
        </div>

        {/* סיכום מהיר + מד התאמה + הבהרה קומפקטית */}
        <div className="p-4 space-y-3">
          <p className="text-sm font-semibold text-slate-800 leading-snug">
            {pest.shortTagline}
          </p>

          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-l from-brand-500 to-brand-700 transition-all duration-500"
              style={{ width: `${matchPercent}%` }}
            />
          </div>

          {/* 3. מיקום ה-CTA לוואטסאפ — בולט ונגיש מיד מתחת למזיק שזוהה */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-4 py-3.5 text-sm sm:text-base font-extrabold text-white shadow-md shadow-emerald-600/20 hover:bg-emerald-700 active:scale-[0.99] transition-all focus:outline-none focus:ring-4 focus:ring-emerald-200"
          >
            <MessageCircle className="h-5 w-5 shrink-0" />
            <span>תיאום ניטור, אבחון והדברה בוואטסאפ</span>
            <ExternalLink className="h-4 w-4 shrink-0 opacity-85" />
          </a>

          {/* הבהרה מקצועית קצרה על מגבלת זיהוי דיגיטלי */}
          <div className="flex items-start gap-2 rounded-xl bg-slate-50 border border-slate-200/80 px-3 py-2 text-xs text-slate-600">
            <Info className="h-3.5 w-3.5 text-brand-700 shrink-0 mt-0.5" />
            <p className="leading-snug">
              <strong className="font-bold text-slate-800">
                זיהוי דיגיטלי ראשוני:
              </strong>{' '}
              אינו ודאי ב-100% — לאישור סופי מומלץ לאמת ממצא מיקרוסקופית או
              בניטור מקצועי בשטח.
            </p>
          </div>

          {isLowConfidence && (
            <div className="flex items-start gap-2 rounded-xl bg-sky-50 border border-sky-200 px-3 py-2 text-xs text-sky-900">
              <HelpCircle className="h-3.5 w-3.5 text-sky-600 shrink-0 mt-0.5" />
              <p className="leading-snug">
                רמת הביטחון נמוכה יחסית עקב תשובות כלליות — מומלץ להיעזר בניטור
                או אבחון מיקרוסקופי.
              </p>
            </div>
          )}

          {/* מידע מעמיק מתקפל (מונע גלילה מיותרת במבט ראשון) */}
          <div className="border-t border-slate-100 pt-2">
            <button
              type="button"
              onClick={() => setShowPestDetails((prev) => !prev)}
              className="w-full flex items-center justify-between py-1 text-xs font-bold text-brand-800 hover:text-brand-950 transition-colors"
            >
              <span className="inline-flex items-center gap-1.5">
                <Bug className="h-3.5 w-3.5" />
                <span>מאפייני המזיק, העקיצה וצעדים ראשוניים</span>
              </span>
              {showPestDetails ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>

            {showPestDetails && (
              <div className="mt-2.5 space-y-3 text-xs text-slate-700">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-slate-50 p-3 space-y-1">
                    <h3 className="font-bold text-brand-800">התנהגות ומאפיינים</h3>
                    <p className="leading-relaxed">{pest.behavior}</p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3 space-y-1">
                    <h3 className="font-bold text-brand-800">מאפייני העקיצה</h3>
                    <p className="leading-relaxed">{pest.biteCharacteristics}</p>
                  </div>
                </div>
                <div className="rounded-xl bg-brand-50/60 border border-brand-100 p-3 space-y-1.5">
                  <h3 className="font-bold text-brand-900">צעדים ראשוניים בבית/בחצר</h3>
                  <ul className="space-y-1">
                    {pest.initialActions.map((action, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-brand-700 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{action}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* שאלות מחקר אנונימיות קומפקטיות (רשות — לפני המוצרים) */}
      <CompactResearchBar
        researchProfile={researchProfile}
        onSaveProfile={setResearchProfile}
      />

      {/* 2. כרטיסי פתרונות קומפקטיים ומותאמים אישית */}
      {recommendation && (
        <section
          aria-labelledby="personalized-solutions-heading"
          className="space-y-2.5"
        >
          <div className="flex items-center justify-between px-1">
            <h2
              id="personalized-solutions-heading"
              className="text-base font-extrabold text-slate-900"
            >
              {recommendation.headline}
            </h2>
          </div>

          {contextualInsight?.summary && (
            <div className="rounded-2xl bg-teal-50/80 border border-teal-200 px-3.5 py-2.5 flex items-start gap-2 text-xs text-teal-950">
              <MapPin className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" />
              <p className="leading-relaxed">{contextualInsight.summary}</p>
            </div>
          )}

          {recommendation.mode === 'products' ? (
            <div className="space-y-2.5">
              <div
                className={`grid gap-2.5 ${
                  recommendation.products.length === 2
                    ? 'grid-cols-2'
                    : 'grid-cols-2 sm:grid-cols-3'
                }`}
              >
                {recommendation.products.map((product, idx) => (
                  <div
                    key={product.id}
                    className={
                      recommendation.products.length === 3 && idx === 2
                        ? 'col-span-2 sm:col-span-1 flex'
                        : 'flex'
                    }
                  >
                    <CompactProductCard product={product} />
                  </div>
                ))}
              </div>
              {recommendation.supplementaryNote && (
                <p className="rounded-xl bg-slate-100/80 px-3 py-2 text-xs text-slate-600 leading-snug">
                  {recommendation.supplementaryNote}
                </p>
              )}
            </div>
          ) : (
            <div className="rounded-2xl bg-brand-50/70 border border-brand-200 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-brand-700/10 px-2.5 py-1 text-xs font-extrabold text-brand-900">
                  <ShieldCheck className="h-3.5 w-3.5 text-brand-700" />
                  <span>{recommendation.badge}</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {recommendation.rationale}
              </p>
              <ul className="space-y-1.5">
                {recommendation.guidancePoints.slice(0, 3).map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-1.5 text-xs text-slate-800"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-brand-700 shrink-0 mt-0.5" />
                    <span className="leading-snug">{point}</span>
                  </li>
                ))}
              </ul>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-emerald-700 transition-colors"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>{recommendation.ctaLabel}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-85" />
              </a>
            </div>
          )}
        </section>
      )}

      {/* כרטיסי פתרונות משלימים קומפקטיים (הקלה, מיקרוסקופ ושירותי מומחה) */}
      <section aria-labelledby="universal-cards-heading" className="space-y-2.5">
        <h2
          id="universal-cards-heading"
          className="text-base font-extrabold text-slate-900 px-1"
        >
          הקלה מיידית, אבחון עצמי ומומחים
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {/* כרטיס 1: מרפא עקיצות */}
          <article className="rounded-2xl bg-white border border-slate-200/90 p-3 shadow-sm flex flex-col justify-between gap-2.5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-rose-50 text-rose-600 shrink-0">
                  <HeartPulse className="h-4 w-4" />
                </span>
                <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 leading-tight">
                  {UNIVERSAL_SOLUTIONS.biteRelief.name}
                </h3>
              </div>
              <p className="text-xs text-slate-600 leading-snug">
                הקלה מהירה על גרד ונפיחות לכל סוגי העקיצות.
              </p>
            </div>
            <a
              href={UNIVERSAL_SOLUTIONS.biteRelief.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-1 rounded-xl bg-brand-700 px-2.5 py-2 text-xs font-bold text-white hover:bg-brand-800 transition-colors"
            >
              <span>למוצר</span>
              <ExternalLink className="h-3 w-3 shrink-0" />
            </a>
          </article>

          {/* כרטיס 2: מיקרוסקופ Dino-Lite */}
          <article className="rounded-2xl bg-white border border-slate-200/90 p-3 shadow-sm flex flex-col justify-between gap-2.5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700 shrink-0">
                  <Microscope className="h-4 w-4" />
                </span>
                <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 leading-tight">
                  מיקרוסקופ Dino-Lite
                </h3>
              </div>
              <p className="text-xs text-slate-600 leading-snug">
                הגדלה וצילום ממצאים לזיהוי עצמי מדויק.
              </p>
            </div>
            <a
              href={UNIVERSAL_SOLUTIONS.selfDiagnosis.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-1 rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold text-slate-800 hover:border-brand-400 hover:bg-brand-50/40 transition-colors"
            >
              <span>לפרטים</span>
              <ExternalLink className="h-3 w-3 shrink-0" />
            </a>
          </article>

          {/* כרטיס 3: שירותי מומחה */}
          <article className="col-span-2 sm:col-span-1 rounded-2xl bg-slate-900 text-white p-3 shadow-sm flex flex-col justify-between gap-2.5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300 shrink-0">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <h3 className="text-xs sm:text-sm font-extrabold leading-tight">
                  שירותי מומחה בשטח
                </h3>
              </div>
              <p className="text-xs text-slate-300 leading-snug">
                ניטור, אבחון מדויק ומענה מקצועי לשירותי הדברה.
              </p>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-2.5 py-2 text-xs font-extrabold text-white hover:bg-emerald-400 transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" />
              <span>פנייה בוואטסאפ</span>
              <ExternalLink className="h-3 w-3 shrink-0" />
            </a>
          </article>
        </div>
      </section>

      {/* אפשרות נוספת קרובה (קומפקטית) */}
      {closeAlternatives.length > 0 && (
        <section className="rounded-2xl bg-amber-50/70 border border-amber-200/80 p-3.5 space-y-2.5">
          <h2 className="text-xs sm:text-sm font-extrabold text-amber-950">
            אפשרות נוספת בהתאמה קרובה:
          </h2>
          <div className="space-y-2">
            {closeAlternatives.map((item) => (
              <AlternativePestRow key={item.pest.id} item={item} />
            ))}
          </div>
        </section>
      )}

      {/* השוואת כל 7 המזיקים (מתקפל) */}
      <section className="rounded-2xl bg-white border border-slate-200/80 shadow-sm overflow-hidden">
        <button
          type="button"
          onClick={() => setShowAllScores((prev) => !prev)}
          className="w-full flex items-center justify-between px-4 py-3 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
        >
          <span className="inline-flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-brand-700" />
            <span>דירוג מלא של כל 7 המזיקים</span>
          </span>
          {showAllScores ? (
            <ChevronUp className="h-4 w-4 text-slate-500" />
          ) : (
            <ChevronDown className="h-4 w-4 text-slate-500" />
          )}
        </button>

        {showAllScores && (
          <div className="border-t border-slate-100 px-4 py-3 space-y-2.5">
            {rankedPests.map((item, idx) => (
              <div key={item.pest.id} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800">
                    {idx + 1}. {item.pest.name}
                  </span>
                  <span className="text-slate-600 font-medium">
                    {item.matchPercent}% (
                    {item.rawScore > 0 ? `+${item.rawScore}` : item.rawScore}{' '}
                    נק׳)
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      idx === 0 ? 'bg-brand-600' : 'bg-slate-400'
                    }`}
                    style={{ width: `${item.matchPercent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* הבהרה רפואית קומפקטית + כפתורי ניווט */}
      <section className="rounded-2xl bg-amber-50/90 border border-amber-200 p-3.5 space-y-3">
        <div className="flex items-start gap-2 text-xs text-amber-950/90">
          <AlertTriangle className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
          <p className="leading-snug">
            <strong>הבהרה:</strong> המידע אינו תחליף לבדיקת מדביר מוסמך או
            ייעוץ רפואי. במקרה של נפיחות חריגה או תגובה אלרגית יש לפנות לרופא.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onRestart}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-700 px-3 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-brand-800 active:scale-[0.99] transition-all"
          >
            <RotateCcw className="h-4 w-4" />
            <span>אבחון מחדש</span>
          </button>

          <button
            type="button"
            onClick={onEditLast}
            className="inline-flex items-center justify-center rounded-xl border border-amber-300 bg-white px-3 py-2.5 text-xs sm:text-sm font-bold text-amber-950 hover:bg-amber-100/60 transition-colors"
          >
            <span>לשאלה האחרונה</span>
          </button>
        </div>
      </section>
    </div>
  );
}

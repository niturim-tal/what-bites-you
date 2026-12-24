import React from 'react';
import {
  Bug,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  ShieldAlert,
  Sparkles,
  ArrowLeft,
} from 'lucide-react';
import { PESTS, QUESTIONS } from '../data/quizData';

export default function WelcomeScreen({ onStart }) {
  return (
    <div className="animate-fade-slide-in space-y-6">
      {/* כרטיס פתיחה ראשי */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-bl from-brand-800 via-brand-700 to-teal-900 p-6 sm:p-10 text-white shadow-xl shadow-brand-900/15">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-12 -top-12 h-48 w-48 rounded-full bg-brand-400/20 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -right-10 h-56 w-56 rounded-full bg-emerald-300/15 blur-3xl"
        />

        <div className="relative z-10 space-y-5">
          {/* לוגו קוטיקולה + תגית משנה */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center rounded-2xl bg-white px-3.5 py-2 shadow-md shadow-black/10">
              <img
                src="/cuticula-logo.jpg"
                alt="קוטיקולה — מגזין ההדברה הישראלי"
                className="max-h-[60px] sm:max-h-[72px] w-auto object-contain"
              />
            </div>

            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs sm:text-sm font-medium backdrop-blur-sm border border-white/15">
              <Sparkles className="h-4 w-4 text-brand-200" />
              <span>כלי אבחון ראשוני חכם ומהיר</span>
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              מה עוקץ אותך?
            </h1>
            <p className="text-brand-50/95 text-base sm:text-lg leading-relaxed max-w-xl">
              קמת עם עקיצות לא מזוהות בבית או בחצר? ענה על{' '}
              <strong className="font-bold text-white">
                {QUESTIONS.length} שאלות קצרות וממוקדות
              </strong>{' '}
              וקבל אבחון ראשוני מבוסס מאפיינים מול 7 המזיקים העוקצים הנפוצים
              בישראל — כולל תמונה, הסבר ודרכי התמודדות ראשוניות.
            </p>
          </div>

          <div className="pt-2 space-y-3">
            <button
              type="button"
              onClick={onStart}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-2xl bg-white px-7 py-4 text-lg font-bold text-brand-900 shadow-lg shadow-black/15 transition-all hover:bg-brand-50 hover:scale-[1.01] active:scale-[0.99] focus:outline-none focus:ring-4 focus:ring-brand-300/50"
            >
              <span>התחל באבחון</span>
              <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
            </button>

            <div>
              <a
                href="https://www.cuticula.co.il/מה-עוקץ-אותך/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-100/95 underline decoration-brand-200/60 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
              >
                <span>איך נבנה השאלון ומה עומד מאחוריו?</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-85" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* יתרונות ותהליך קצר */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="rounded-2xl bg-white p-4 border border-slate-200/80 shadow-sm flex items-start gap-3">
          <div className="rounded-xl bg-brand-50 p-2.5 text-brand-700 shrink-0">
            <ClipboardList className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-bold text-slate-800 text-sm">10 שאלות ממוקדות</h2>
            <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
              מיקום, שעות פעילות, תבנית העקיצות ותגובת העור — כ-2 דקות בלבד.
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-4 border border-slate-200/80 shadow-sm flex items-start gap-3">
          <div className="rounded-xl bg-brand-50 p-2.5 text-brand-700 shrink-0">
            <Bug className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-bold text-slate-800 text-sm">7 מזיקים נפוצים</h2>
            <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
              פרעושים, נמלת האש, פשפש המיטה, יתושים, קרציונים וזבובי חול.
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-4 border border-slate-200/80 shadow-sm flex items-start gap-3">
          <div className="rounded-xl bg-brand-50 p-2.5 text-brand-700 shrink-0">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-bold text-slate-800 text-sm">הנחיות ראשוניות</h2>
            <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
              פירוט מאפייני המזיק וצעדים פרקטיים לטיפול ראשוני בבית או בחצר.
            </p>
          </div>
        </div>
      </section>

      {/* הצצה ל-7 המזיקים שנבדקים */}
      <section className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-sm space-y-3.5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-700">
            המזיקים הנבדקים באבחון:
          </h2>
          <span className="text-xs text-slate-500">{PESTS.length} מינים</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {PESTS.map((pest) => (
            <div
              key={pest.id}
              className="inline-flex items-center gap-2 rounded-full bg-slate-50 border border-slate-200/90 pl-3 pr-1.5 py-1 text-xs font-medium text-slate-700"
            >
              <img
                src={pest.image}
                alt={pest.name}
                className="h-6 w-6 rounded-full object-cover border border-slate-200"
                loading="lazy"
              />
              <span>{pest.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* הערת שקיפות קצרה */}
      <div className="flex items-start gap-2.5 rounded-2xl bg-amber-50/80 border border-amber-200/80 px-4 py-3 text-xs text-amber-900">
        <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          השאלון נועד לסייע בזיהוי ראשוני בלבד ואינו מהווה תחליף לבדיקה של
          מדביר מוסמך או ייעוץ רפואי.
        </p>
      </div>
    </div>
  );
}

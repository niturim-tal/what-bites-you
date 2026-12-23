import React from 'react';
import { ArrowLeft, ArrowRight, Check, Circle } from 'lucide-react';

export default function QuizScreen({
  question,
  questionIndex,
  totalQuestions,
  selectedOptionIds,
  onToggleOption,
  onNext,
  onBack,
}) {
  const progressPercent = Math.round(
    ((questionIndex + 1) / totalQuestions) * 100
  );
  const isLastQuestion = questionIndex === totalQuestions - 1;
  const hasSelection = selectedOptionIds.length > 0;

  return (
    <div key={question.id} className="animate-fade-slide-in space-y-5">
      {/* מד התקדמות */}
      <div className="rounded-2xl bg-white p-4 border border-slate-200/80 shadow-sm space-y-2.5">
        <div className="flex items-center justify-between text-sm">
          <span className="font-bold text-brand-800">
            שאלה {questionIndex + 1} מתוך {totalQuestions}
          </span>
          <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
            {progressPercent}%
          </span>
        </div>
        <div
          className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100"
          role="progressbar"
          aria-valuenow={questionIndex + 1}
          aria-valuemin={1}
          aria-valuemax={totalQuestions}
          aria-label={`התקדמות בשאלון: שאלה ${questionIndex + 1} מתוך ${totalQuestions}`}
        >
          <div
            className="h-full rounded-full bg-gradient-to-l from-brand-500 to-brand-700 transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* כרטיס השאלה */}
      <section className="rounded-3xl bg-white p-5 sm:p-8 border border-slate-200/80 shadow-md shadow-slate-200/50 space-y-6">
        <div className="space-y-1.5">
          <div className="inline-flex items-center rounded-lg bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">
            {question.multiSelect ? 'בחירה מרובה' : 'בחירה אחת'}
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
            {question.title}
          </h2>
          {question.subtitle && (
            <p className="text-sm text-slate-500">{question.subtitle}</p>
          )}
        </div>

        {/* אפשרויות תשובה */}
        <div
          className="space-y-2.5"
          role={question.multiSelect ? 'group' : 'radiogroup'}
          aria-label={question.title}
        >
          {question.options.map((option) => {
            const isSelected = selectedOptionIds.includes(option.id);
            return (
              <button
                key={option.id}
                type="button"
                role={question.multiSelect ? 'checkbox' : 'radio'}
                aria-checked={isSelected}
                onClick={() => onToggleOption(question, option)}
                className={`w-full min-h-[54px] flex items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3.5 text-right transition-all duration-150 focus:outline-none focus:ring-4 focus:ring-brand-200 ${
                  isSelected
                    ? 'border-brand-600 bg-brand-50/75 text-brand-950 shadow-sm'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-brand-300 hover:bg-slate-50/80'
                }`}
              >
                <span className="text-base font-semibold leading-snug">
                  {option.label}
                </span>

                {/* אינדיקטור בחירה (Checkbox או Radio) */}
                {question.multiSelect ? (
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 transition-colors ${
                      isSelected
                        ? 'border-brand-600 bg-brand-600 text-white'
                        : 'border-slate-300 bg-white text-transparent'
                    }`}
                  >
                    <Check className="h-4 w-4 stroke-[3]" />
                  </span>
                ) : (
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                      isSelected
                        ? 'border-brand-600 bg-brand-600 text-white'
                        : 'border-slate-300 bg-white text-transparent'
                    }`}
                  >
                    <Circle className="h-2.5 w-2.5 fill-current" />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* כפתורי ניווט */}
        <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus:ring-4 focus:ring-slate-200"
          >
            <ArrowRight className="h-4 w-4" />
            <span>
              {questionIndex === 0
                ? 'חזרה למסך הפתיחה'
                : 'חזרה לשאלה הקודמת'}
            </span>
          </button>

          <button
            type="button"
            onClick={onNext}
            disabled={!hasSelection}
            className={`inline-flex items-center justify-center gap-2 rounded-2xl px-7 py-3.5 text-base font-bold transition-all focus:outline-none focus:ring-4 focus:ring-brand-300 ${
              hasSelection
                ? 'bg-brand-700 text-white shadow-md shadow-brand-700/20 hover:bg-brand-800 active:scale-[0.99]'
                : 'cursor-not-allowed bg-slate-200 text-slate-400'
            }`}
          >
            <span>
              {isLastQuestion ? 'הצג תוצאות אבחון' : 'המשך לשאלה הבאה'}
            </span>
            <ArrowLeft className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}

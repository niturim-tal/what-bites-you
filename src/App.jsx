import React, { useMemo, useState } from 'react';
import { Bug, RotateCcw } from 'lucide-react';
import { QUESTIONS } from './data/quizData';
import { calculateResults } from './utils/scoring';
import { createDiagnosisId } from './utils/sheetsSync';
import WelcomeScreen from './components/WelcomeScreen';
import QuizScreen from './components/QuizScreen';
import ResultsScreen from './components/ResultsScreen';

export default function App() {
  const [screen, setScreen] = useState('welcome'); // 'welcome' | 'quiz' | 'results'
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [diagnosisMeta, setDiagnosisMeta] = useState({
    id: null,
    diagnosedAt: null,
  });

  const currentQuestion = QUESTIONS[currentQuestionIndex];
  const selectedForCurrent = answers[currentQuestion?.id] || [];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStart = () => {
    setScreen('quiz');
    setCurrentQuestionIndex(0);
    scrollToTop();
  };

  const handleRestart = () => {
    setAnswers({});
    setCurrentQuestionIndex(0);
    setDiagnosisMeta({ id: null, diagnosedAt: null });
    setScreen('welcome');
    scrollToTop();
  };

  const handleToggleOption = (question, option) => {
    setAnswers((prev) => {
      const current = prev[question.id] || [];

      if (!question.multiSelect) {
        return {
          ...prev,
          [question.id]: [option.id],
        };
      }

      // טיפול באפשרויות בלעדיות (כמו "לא יודע", "אין בעל חיים", "לא ראיתי את העוקץ")
      if (option.exclusive) {
        const isAlreadySelected = current.includes(option.id);
        return {
          ...prev,
          [question.id]: isAlreadySelected ? [] : [option.id],
        };
      }

      const exclusiveIds = new Set(
        question.options.filter((o) => o.exclusive).map((o) => o.id)
      );
      const withoutExclusive = current.filter((id) => !exclusiveIds.has(id));

      const nextSelection = withoutExclusive.includes(option.id)
        ? withoutExclusive.filter((id) => id !== option.id)
        : [...withoutExclusive, option.id];

      return {
        ...prev,
        [question.id]: nextSelection,
      };
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      scrollToTop();
    } else {
      setDiagnosisMeta((prev) => ({
        id: prev.id || createDiagnosisId(),
        diagnosedAt: prev.diagnosedAt || new Date(),
      }));
      setScreen('results');
      scrollToTop();
    }
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
      scrollToTop();
    } else {
      setScreen('welcome');
      scrollToTop();
    }
  };

  const handleEditLast = () => {
    setCurrentQuestionIndex(QUESTIONS.length - 1);
    setScreen('quiz');
    scrollToTop();
  };

  const results = useMemo(() => {
    if (screen !== 'results') return null;
    return calculateResults(answers);
  }, [screen, answers]);

  return (
    <div dir="rtl" className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* כותרת עליונה נקייה */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-2.5">
          <button
            type="button"
            onClick={handleRestart}
            className="flex items-center gap-2.5 text-right focus:outline-none group"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-700 text-white shadow-sm group-hover:bg-brand-800 transition-colors">
              <Bug className="h-4 w-4" />
            </span>
            <div>
              <span className="block text-sm sm:text-base font-extrabold text-slate-900 leading-none">
                מה עוקץ אותך?
              </span>
              <span className="block text-[11px] font-medium text-slate-500 mt-0.5">
                שאלון לאבחון מזיקים עוקצים
              </span>
            </div>
          </button>

          {screen !== 'welcome' && (
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>מהתחלה</span>
            </button>
          )}
        </div>
      </header>

      {/* תוכן מרכזי (Mobile-First) */}
      <main className="mx-auto w-full max-w-2xl flex-1 px-3.5 sm:px-4 py-4 sm:py-6">
        {screen === 'welcome' && <WelcomeScreen onStart={handleStart} />}

        {screen === 'quiz' && currentQuestion && (
          <QuizScreen
            question={currentQuestion}
            questionIndex={currentQuestionIndex}
            totalQuestions={QUESTIONS.length}
            selectedOptionIds={selectedForCurrent}
            onToggleOption={handleToggleOption}
            onNext={handleNext}
            onBack={handleBack}
          />
        )}

        {screen === 'results' && results && (
          <ResultsScreen
            results={results}
            diagnosisId={diagnosisMeta.id}
            diagnosedAt={diagnosisMeta.diagnosedAt}
            onRestart={handleRestart}
            onEditLast={handleEditLast}
          />
        )}
      </main>

      {/* פוטר מינימליסטי */}
      <footer className="border-t border-slate-200/70 bg-white/70 py-4 text-center text-xs text-slate-500 px-4">
        מה עוקץ אותך? • כלי עזר לאבחון ראשוני של מזיקים עוקצים בישראל
      </footer>
    </div>
  );
}

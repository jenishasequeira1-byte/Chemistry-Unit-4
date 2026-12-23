import { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { MODULES } from '../data/lessons';
import { QUIZ_QUESTIONS } from '../data/quiz';
import type { ModuleId, QuizAttempt, QuizQuestion } from '../types/curriculum';

interface QuizViewProps {
  initialModuleFilter: ModuleId | 'all';
  quizHistory: QuizAttempt[];
  onRecordAttempt: (attempt: QuizAttempt) => void;
}

type QuizStage = 'setup' | 'active' | 'summary';

function pickQuestions(moduleFilter: ModuleId | 'all', count: number): QuizQuestion[] {
  const pool =
    moduleFilter === 'all'
      ? [...QUIZ_QUESTIONS]
      : QUIZ_QUESTIONS.filter((q) => q.moduleId === moduleFilter);
  // Shuffle
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(count, pool.length));
}

export function QuizView({ initialModuleFilter, quizHistory, onRecordAttempt }: QuizViewProps) {
  const [stage, setStage] = useState<QuizStage>('setup');
  const [moduleFilter, setModuleFilter] = useState<ModuleId | 'all'>(initialModuleFilter);
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finalAttempt, setFinalAttempt] = useState<QuizAttempt | null>(null);

  const startSession = (filterOverride?: ModuleId | 'all') => {
    const chosenFilter = filterOverride ?? moduleFilter;
    const picked = pickQuestions(chosenFilter, questionCount);
    setModuleFilter(chosenFilter);
    setQuestions(picked);
    setCurrentIdx(0);
    setAnswers({});
    setFinalAttempt(null);
    setStage('active');
  };

  if (stage === 'setup') {
    const availableCount =
      moduleFilter === 'all'
        ? QUIZ_QUESTIONS.length
        : QUIZ_QUESTIONS.filter((q) => q.moduleId === moduleFilter).length;

    return (
      <div className="max-w-3xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Practice Exam Simulator</h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1">
            Test definitions, syntheses, comparison tables, and numerical problems (DP, M̄n/M̄w/PDI, % Atom Economy).
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-semibold text-slate-900 block">1. Choose Scope</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                { id: 'all' as const, label: 'Full Unit 4 Mock', sub: `${QUIZ_QUESTIONS.length} questions` },
                { id: 'nanomaterials' as const, label: 'Nanomaterials', sub: '10 questions' },
                { id: 'polymers' as const, label: 'Polymers & OLEDs', sub: '14 questions' },
                { id: 'green-chemistry' as const, label: 'Green Chemistry', sub: '6 questions' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setModuleFilter(opt.id)}
                  className={`text-left px-4 py-3 rounded-lg border transition-colors cursor-pointer ${
                    moduleFilter === opt.id
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <div className="text-sm font-semibold">{opt.label}</div>
                  <div className={`text-xs mt-0.5 ${moduleFilter === opt.id ? 'text-slate-300' : 'text-slate-500'}`}>
                    {opt.sub}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 border-t border-slate-100 pt-5">
            <label className="text-sm font-semibold text-slate-900 block">2. Quiz Length</label>
            <div className="flex flex-wrap gap-2">
              {[6, 10, 20, availableCount].filter((n, i, arr) => n <= availableCount && arr.indexOf(n) === i).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setQuestionCount(n)}
                  className={`px-4 py-2 text-sm font-mono font-medium rounded-lg border transition-colors cursor-pointer ${
                    questionCount === n || (questionCount > availableCount && n === availableCount)
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {n === availableCount ? `All (${n})` : `${n} Questions`}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => startSession()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Start Practice Quiz
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Recent History */}
        {quizHistory.length > 0 && (
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="text-base font-semibold text-slate-900">Recent Attempts</h2>
            <div className="divide-y divide-slate-100 text-sm">
              {quizHistory.slice(0, 5).map((attempt) => {
                const pct = Math.round((attempt.score / attempt.total) * 100);
                return (
                  <div key={attempt.id} className="py-2.5 flex items-center justify-between gap-4">
                    <span className="text-slate-700">
                      {attempt.moduleFilter === 'all'
                        ? 'Full Unit 4 Mock'
                        : MODULES.find((m) => m.id === attempt.moduleFilter)?.title}
                    </span>
                    <span className="font-mono font-semibold text-slate-900 tabular-nums">
                      {attempt.score}/{attempt.total} ({pct}%)
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (stage === 'active') {
    const q = questions[currentIdx];
    const selected = answers[q.id];
    const isAnswered = selected !== undefined;
    const isLast = currentIdx === questions.length - 1;
    const progressPct = ((currentIdx + (isAnswered ? 1 : 0)) / questions.length) * 100;

    const handleFinish = () => {
      const breakdown: Record<ModuleId, { correct: number; total: number }> = {
        nanomaterials: { correct: 0, total: 0 },
        polymers: { correct: 0, total: 0 },
        'green-chemistry': { correct: 0, total: 0 },
      };
      let score = 0;
      questions.forEach((item) => {
        breakdown[item.moduleId].total += 1;
        if (answers[item.id] === item.correctIndex) {
          score += 1;
          breakdown[item.moduleId].correct += 1;
        }
      });
      const attempt: QuizAttempt = {
        id: `quiz-${Date.now()}`,
        timestamp: Date.now(),
        moduleFilter,
        score,
        total: questions.length,
        breakdown,
      };
      setFinalAttempt(attempt);
      onRecordAttempt(attempt);
      setStage('summary');
    };

    return (
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Progress Header */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-600">
            <span>
              Question {currentIdx + 1} of {questions.length} · {q.topic}
            </span>
            <button
              type="button"
              onClick={() => setStage('setup')}
              className="underline hover:text-slate-900 cursor-pointer"
            >
              Exit quiz
            </button>
          </div>
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-slate-900 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="space-y-3">
            <div className="text-xs text-slate-500">
              {MODULES.find((m) => m.id === q.moduleId)?.title}
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 leading-snug">
              {q.question}
            </h2>
            {q.equation && (
              <div className="font-mono text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-slate-800">
                {q.equation}
              </div>
            )}
          </div>

          <div className="space-y-2.5">
            {q.options.map((opt, idx) => {
              let cls = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100';
              if (isAnswered) {
                if (idx === q.correctIndex) {
                  cls = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-medium';
                } else if (idx === selected) {
                  cls = 'bg-red-50 border-red-400 text-red-900';
                } else {
                  cls = 'bg-white border-slate-100 text-slate-400';
                }
              }
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                  className={`w-full text-left flex items-center justify-between gap-3 px-4 py-3 text-sm rounded-lg border transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                >
                  <span>{opt}</span>
                  {isAnswered && idx === q.correctIndex && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  )}
                  {isAnswered && idx === selected && idx !== q.correctIndex && (
                    <XCircle className="w-4 h-4 text-red-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div
              className={`rounded-xl p-4 text-sm border leading-relaxed ${
                selected === q.correctIndex
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              <span className="font-semibold">
                {selected === q.correctIndex ? 'Correct. ' : 'Explanation: '}
              </span>
              {q.explanation}
            </div>
          )}

          <div className="flex justify-end pt-2">
            <button
              type="button"
              disabled={!isAnswered}
              onClick={() => (isLast ? handleFinish() : setCurrentIdx((i) => i + 1))}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-slate-900 text-white rounded-lg hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
            >
              {isLast ? 'See Score Breakdown' : 'Next Question'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Summary screen
  const missed = questions.filter((q) => answers[q.id] !== q.correctIndex);
  const pct = finalAttempt ? Math.round((finalAttempt.score / finalAttempt.total) * 100) : 0;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <div className="text-xs text-slate-500">Quiz Complete</div>
            <h1 className="text-4xl font-mono font-semibold text-slate-900 tabular-nums mt-1">
              {finalAttempt?.score}/{finalAttempt?.total} ({pct}%)
            </h1>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => startSession()}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium bg-slate-900 text-white rounded-lg hover:bg-slate-800 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Retake
            </button>
            <button
              type="button"
              onClick={() => setStage('setup')}
              className="px-4 py-2 text-sm font-medium bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 cursor-pointer"
            >
              New Setup
            </button>
          </div>
        </div>

        {/* Breakdown by module */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {MODULES.map((mod) => {
            const b = finalAttempt?.breakdown[mod.id];
            if (!b || b.total === 0) return null;
            return (
              <div key={mod.id} className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <div className="text-xs text-slate-500">{mod.title}</div>
                <div className="text-2xl font-mono font-semibold text-slate-900 tabular-nums mt-1">
                  {b.correct}/{b.total}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Missed Questions Review */}
      {missed.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-slate-900">
            Review Missed Questions ({missed.length})
          </h2>
          <div className="divide-y divide-slate-100">
            {missed.map((q) => (
              <div key={q.id} className="py-4 space-y-1.5">
                <div className="text-sm font-semibold text-slate-900">{q.question}</div>
                <div className="text-xs text-red-700">
                  Your answer: {q.options[answers[q.id]]}
                </div>
                <div className="text-xs text-emerald-800 font-medium">
                  Correct answer: {q.options[q.correctIndex]}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{q.explanation}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

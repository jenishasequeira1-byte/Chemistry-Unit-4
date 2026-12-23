import { ArrowRight, BookOpen, CheckCircle2, FileText, FlaskConical, Layers, Target } from 'lucide-react';
import { FLASHCARDS } from '../data/flashcards';
import { LESSONS, MODULES } from '../data/lessons';
import type { AppView, LabId, ModuleId, StudyProgress } from '../types/curriculum';

interface OverviewViewProps {
  progress: StudyProgress;
  onNavigate: (view: AppView) => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenLab: (labId: LabId) => void;
  onStartQuiz: (moduleFilter: ModuleId | 'all') => void;
  onOpenNotes: (moduleId: ModuleId) => void;
}

export function OverviewView({
  progress,
  onNavigate,
  onOpenLesson,
  onOpenLab,
  onStartQuiz,
  onOpenNotes,
}: OverviewViewProps) {
  const totalLessons = LESSONS.length;
  const completedCount = progress.completedLessons.length;
  const masteredCards = FLASHCARDS.filter((c) => progress.cardRatings[c.id] === 'mastered').length;
  const reviewCards = FLASHCARDS.filter((c) => progress.cardRatings[c.id] === 'again').length;
  const lastQuiz = progress.quizHistory[0];
  const resumeLesson =
    LESSONS.find((l) => l.id === progress.lastLessonId) ??
    LESSONS.find((l) => !progress.completedLessons.includes(l.id)) ??
    LESSONS[0];

  const overallPercent = Math.round(((completedCount + masteredCards * 0.25) / (totalLessons + FLASHCARDS.length * 0.25)) * 100);

  return (
    <div className="space-y-12">
      {/* Editorial Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between gap-8 py-2">
          <div className="space-y-4">
            <div className="text-xs font-medium text-slate-500">
              Chemistry Unit 4 · 32 Handwritten Pages Distilled · 3 Chapters
            </div>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-slate-900 leading-[1.08] max-w-2xl">
              Master nanomaterials, polymers, and green chemistry
            </h1>
            <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
              Every definition, synthesis route, comparison table, equation, and diagram from your three attached PDFs — reorganized into interactive lessons, live simulations, flashcards, and exam practice.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenLesson(resumeLesson.id)}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              {completedCount === 0 ? 'Start Learning' : `Resume: ${resumeLesson.title}`}
            </button>
            <button
              type="button"
              onClick={() => onStartQuiz('all')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium bg-white text-slate-900 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Target className="w-4 h-4" />
              Take Unit 4 Mock Quiz
            </button>
          </div>
        </div>

        {/* Study Readiness Panel */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6">
          <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <div className="text-xs text-slate-500">Unit Readiness</div>
              <div className="text-3xl font-mono font-semibold text-slate-900 tabular-nums mt-0.5">
                {overallPercent}%
              </div>
            </div>
            <div className="text-right text-xs text-slate-500">
              {completedCount} / {totalLessons} lessons complete
            </div>
          </div>

          <div className="space-y-4">
            {MODULES.map((mod) => {
              const modLessons = LESSONS.filter((l) => l.moduleId === mod.id);
              const done = modLessons.filter((l) => progress.completedLessons.includes(l.id)).length;
              const pct = Math.round((done / modLessons.length) * 100);
              return (
                <div key={mod.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-800">
                      {mod.number}. {mod.title}
                    </span>
                    <span className="font-mono text-xs text-slate-500 tabular-nums">
                      {done}/{modLessons.length}
                    </span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${pct}%`, backgroundColor: mod.accentHex }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-100 text-center">
            <div>
              <div className="text-lg font-mono font-semibold text-slate-900 tabular-nums">
                {masteredCards}/{FLASHCARDS.length}
              </div>
              <div className="text-[11px] text-slate-500">Cards Mastered</div>
            </div>
            <div>
              <div className="text-lg font-mono font-semibold text-amber-700 tabular-nums">
                {reviewCards}
              </div>
              <div className="text-[11px] text-slate-500">Need Review</div>
            </div>
            <div>
              <div className="text-lg font-mono font-semibold text-slate-900 tabular-nums">
                {lastQuiz ? `${Math.round((lastQuiz.score / lastQuiz.total) * 100)}%` : '—'}
              </div>
              <div className="text-[11px] text-slate-500">Last Quiz</div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Chapters Row */}
      <section className="space-y-5">
        <div className="flex items-end justify-between gap-4 border-b border-slate-200 pb-3">
          <h2 className="text-2xl font-semibold text-slate-900">Your Three Study Chapters</h2>
          <span className="text-xs text-slate-500">Click any chapter to open lessons or original PDF</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {MODULES.map((mod) => {
            const modLessons = LESSONS.filter((l) => l.moduleId === mod.id);
            const doneCount = modLessons.filter((l) => progress.completedLessons.includes(l.id)).length;
            const firstIncomplete =
              modLessons.find((l) => !progress.completedLessons.includes(l.id)) ?? modLessons[0];

            return (
              <div
                key={mod.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-mono font-medium" style={{ color: mod.accentHex }}>
                      Chapter {mod.number}
                    </span>
                    <span>{mod.pdfPages} PDF pages · {modLessons.length} lessons</span>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900">{mod.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{mod.description}</p>
                </div>

                <div className="space-y-3 pt-4 border-t border-slate-100">
                  <div className="flex items-center justify-between text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-slate-400" />
                      {doneCount} of {modLessons.length} mastered
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenLesson(firstIncomplete.id)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      Open Lessons
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenNotes(mod.id)}
                      className="inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-medium bg-slate-50 text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      aria-label={`View ${mod.title} PDF`}
                    >
                      <FileText className="w-3.5 h-3.5" />
                      PDF
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Study Modes Strip */}
      <section className="space-y-5">
        <div className="flex items-end justify-between gap-4 border-b border-slate-200 pb-3">
          <h2 className="text-2xl font-semibold text-slate-900">Active Study Tools</h2>
          <span className="text-xs text-slate-500">Pick how you want to practice right now</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <button
            type="button"
            onClick={() => onOpenLab('spr-bandgap')}
            className="text-left bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-400 transition-colors flex flex-col justify-between gap-4 cursor-pointer"
          >
            <div className="space-y-2">
              <FlaskConical className="w-5 h-5 text-emerald-700" />
              <div className="text-base font-semibold text-slate-900">Interactive Labs</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Gold SPR shift, hysteresis curves, Tg/Tm transitions, OLED layers, MW/PDI &amp; Atom Economy calculators.
              </p>
            </div>
            <span className="text-xs font-medium text-slate-900 inline-flex items-center gap-1">
              6 simulations <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('recall')}
            className="text-left bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-400 transition-colors flex flex-col justify-between gap-4 cursor-pointer"
          >
            <div className="space-y-2">
              <Layers className="w-5 h-5 text-blue-700" />
              <div className="text-base font-semibold text-slate-900">Flashcard Recall</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {FLASHCARDS.length} flip cards covering every synthesis reaction, monomer, doping type, and principle with self-rating.
              </p>
            </div>
            <span className="text-xs font-medium text-slate-900 inline-flex items-center gap-1">
              Practice deck <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onStartQuiz('all')}
            className="text-left bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-400 transition-colors flex flex-col justify-between gap-4 cursor-pointer"
          >
            <div className="space-y-2">
              <Target className="w-5 h-5 text-amber-700" />
              <div className="text-base font-semibold text-slate-900">Practice Exam</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                30 graded questions including DP, M̄n/M̄w/PDI, and %AE calculations with instant explanations.
              </p>
            </div>
            <span className="text-xs font-medium text-slate-900 inline-flex items-center gap-1">
              Launch quiz <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('notes')}
            className="text-left bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-400 transition-colors flex flex-col justify-between gap-4 cursor-pointer"
          >
            <div className="space-y-2">
              <FileText className="w-5 h-5 text-slate-700" />
              <div className="text-base font-semibold text-slate-900">Original Handwritten PDFs</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Cross-reference all 3 attached source PDFs (7 + 23 + 2 pages) directly inside the study app.
              </p>
            </div>
            <span className="text-xs font-medium text-slate-900 inline-flex items-center gap-1">
              Open viewer <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      </section>
    </div>
  );
}

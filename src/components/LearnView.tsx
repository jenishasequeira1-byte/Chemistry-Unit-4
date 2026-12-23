import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  FlaskConical,
  Search,
} from 'lucide-react';
import { LESSONS, MODULES } from '../data/lessons';
import type { LabId, Lesson, LessonBlock, ModuleId } from '../types/curriculum';

interface LearnViewProps {
  activeLessonId: string;
  completedLessons: string[];
  onSelectLesson: (lessonId: string) => void;
  onToggleComplete: (lessonId: string) => void;
  onOpenLab: (labId: LabId) => void;
  onOpenNotes: (moduleId: ModuleId) => void;
}

function MonomerExerciseBlock({
  rows,
}: {
  rows: Extract<LessonBlock, { type: 'monomer-exercise' }>['rows'];
}) {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const allRevealed = rows.every((r) => revealed[r.molecule]);

  return (
    <div className="border border-slate-200 rounded-xl overflow-hidden bg-white">
      <div className="flex items-center justify-between px-4 py-3 bg-slate-50 border-b border-slate-200">
        <span className="text-xs font-semibold text-slate-700">Click any row to reveal answer</span>
        <button
          type="button"
          onClick={() => {
            if (allRevealed) {
              setRevealed({});
            } else {
              const next: Record<string, boolean> = {};
              rows.forEach((r) => (next[r.molecule] = true));
              setRevealed(next);
            }
          }}
          className="text-xs font-medium text-slate-700 hover:text-slate-900 underline cursor-pointer"
        >
          {allRevealed ? 'Hide all' : 'Reveal all'}
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50/70 text-xs text-slate-500 border-b border-slate-200">
            <tr>
              <th className="px-4 py-2.5 font-medium">Molecule</th>
              <th className="px-4 py-2.5 font-medium">Structure</th>
              <th className="px-4 py-2.5 font-medium">Monomer?</th>
              <th className="px-4 py-2.5 font-medium">Reasoning</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => {
              const isOpen = !!revealed[row.molecule];
              return (
                <tr
                  key={row.molecule}
                  onClick={() => setRevealed((prev) => ({ ...prev, [row.molecule]: !prev[row.molecule] }))}
                  className="hover:bg-slate-50 cursor-pointer transition-colors"
                >
                  <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">{row.molecule}</td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-700 whitespace-nowrap">{row.formula}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {isOpen ? (
                      <span
                        className={`text-xs font-semibold ${
                          row.isMonomer ? 'text-emerald-700' : 'text-red-700'
                        }`}
                      >
                        {row.isMonomer ? 'Yes' : 'No'}
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400 underline">Tap to check</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600">
                    {isOpen ? row.reason : '—'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function QuickCheckCard({ lesson }: { lesson: Lesson }) {
  const [selected, setSelected] = useState<number | null>(null);
  if (!lesson.quickCheck) return null;

  const check = lesson.quickCheck;
  const answered = selected !== null;
  const isCorrect = selected === check.correctIndex;

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h4 className="text-base font-semibold text-slate-900">Quick Mastery Check</h4>
        {answered && (
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="text-xs font-medium text-slate-600 hover:text-slate-900 underline cursor-pointer"
          >
            Try again
          </button>
        )}
      </div>
      <p className="text-sm text-slate-800 leading-relaxed">{check.question}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {check.options.map((opt, idx) => {
          let cls = 'bg-white border-slate-200 text-slate-800 hover:bg-slate-100';
          if (answered) {
            if (idx === check.correctIndex) {
              cls = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-medium';
            } else if (idx === selected) {
              cls = 'bg-red-50 border-red-400 text-red-900';
            } else {
              cls = 'bg-white border-slate-200 text-slate-400';
            }
          }
          return (
            <button
              key={opt}
              type="button"
              disabled={answered}
              onClick={() => setSelected(idx)}
              className={`text-left px-3.5 py-2.5 text-sm rounded-lg border transition-colors cursor-pointer disabled:cursor-default ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {answered && (
        <div
          className={`text-sm p-3.5 rounded-lg border ${
            isCorrect
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-amber-50 border-amber-200 text-amber-900'
          }`}
        >
          <span className="font-semibold">{isCorrect ? 'Correct. ' : 'Review: '}</span>
          {check.explanation}
        </div>
      )}
    </div>
  );
}

export function LearnView({
  activeLessonId,
  completedLessons,
  onSelectLesson,
  onToggleComplete,
  onOpenLab,
  onOpenNotes,
}: LearnViewProps) {
  const [query, setQuery] = useState('');

  const lessonIdx = Math.max(
    0,
    LESSONS.findIndex((l) => l.id === activeLessonId)
  );
  const lesson = LESSONS[lessonIdx];
  const prevLesson = lessonIdx > 0 ? LESSONS[lessonIdx - 1] : null;
  const nextLesson = lessonIdx < LESSONS.length - 1 ? LESSONS[lessonIdx + 1] : null;
  const isDone = completedLessons.includes(lesson.id);
  const activeMod = MODULES.find((m) => m.id === lesson.moduleId) ?? MODULES[0];

  const filteredModules = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MODULES.map((mod) => ({
      mod,
      lessons: LESSONS.filter((l) => {
        if (l.moduleId !== mod.id) return false;
        if (!q) return true;
        return (
          l.title.toLowerCase().includes(q) ||
          l.summary.toLowerCase().includes(q) ||
          l.keyTakeaways.some((k) => k.toLowerCase().includes(q))
        );
      }),
    })).filter((g) => g.lessons.length > 0);
  }, [query]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Sidebar Navigator */}
      <aside className="lg:col-span-4 xl:col-span-3 bg-white border border-slate-200 rounded-xl p-4 lg:sticky lg:top-24 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter lessons..."
            aria-label="Filter lessons"
            className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:border-slate-900 focus:bg-white focus:outline-none"
          />
        </div>

        <nav className="space-y-5 max-h-[65vh] overflow-y-auto pr-1" aria-label="Unit 4 lessons">
          {filteredModules.length === 0 ? (
            <p className="text-xs text-slate-500 py-4 text-center">No lessons match “{query}”.</p>
          ) : (
            filteredModules.map(({ mod, lessons }) => (
              <div key={mod.id} className="space-y-1.5">
                <div className="flex items-center justify-between px-2 text-xs font-semibold text-slate-500">
                  <span>{mod.number}. {mod.title}</span>
                  <span className="font-mono tabular-nums">
                    {lessons.filter((l) => completedLessons.includes(l.id)).length}/{lessons.length}
                  </span>
                </div>
                <div className="space-y-1">
                  {lessons.map((item) => {
                    const active = item.id === lesson.id;
                    const done = completedLessons.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onSelectLesson(item.id)}
                        className={`w-full text-left flex items-start gap-2.5 px-2.5 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                          active
                            ? 'bg-slate-900 text-white'
                            : 'text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {done ? (
                          <CheckCircle2
                            className={`w-4 h-4 mt-0.5 shrink-0 ${active ? 'text-emerald-400' : 'text-emerald-600'}`}
                          />
                        ) : (
                          <Circle
                            className={`w-4 h-4 mt-0.5 shrink-0 ${active ? 'text-slate-400' : 'text-slate-300'}`}
                          />
                        )}
                        <span className="leading-snug">{item.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </nav>
      </aside>

      {/* Main Lesson Content */}
      <article key={lesson.id} className="lg:col-span-8 xl:col-span-9 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-8">
        {/* Header */}
        <header className="space-y-4 border-b border-slate-200 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
            <span>
              {activeMod.number}. {activeMod.title} · Lesson {lesson.order} · {lesson.pdfPageRef}
            </span>
            <button
              type="button"
              onClick={() => onOpenNotes(lesson.moduleId)}
              className="text-slate-700 hover:text-slate-900 underline cursor-pointer"
            >
              View original PDF
            </button>
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
            {lesson.title}
          </h1>
          <p className="text-base text-slate-600 leading-relaxed max-w-3xl">{lesson.summary}</p>
        </header>

        {/* Key Takeaways Box */}
        <section className="bg-slate-50 border border-slate-200/80 rounded-xl p-5 space-y-2.5">
          <div className="text-xs font-semibold text-slate-900">High-Yield Takeaways</div>
          <ul className="space-y-1.5 text-sm text-slate-700 leading-relaxed">
            {lesson.keyTakeaways.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Structured Content Blocks */}
        <div className="space-y-6">
          {lesson.blocks.map((block, idx) => {
            if (block.type === 'heading') {
              return (
                <h2 key={idx} className="text-xl font-semibold text-slate-900 pt-2">
                  {block.text}
                </h2>
              );
            }
            if (block.type === 'prose') {
              return (
                <p key={idx} className="text-[15px] text-slate-700 leading-relaxed max-w-3xl">
                  {block.text}
                </p>
              );
            }
            if (block.type === 'bullets') {
              return (
                <ul key={idx} className="list-disc pl-5 space-y-2 text-[15px] text-slate-700 leading-relaxed max-w-3xl">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            }
            if (block.type === 'formula') {
              return (
                <div key={idx} className="bg-slate-900 text-white rounded-xl p-5 space-y-1.5">
                  <div className="text-xs text-slate-400">{block.label}</div>
                  <div className="font-mono text-sm sm:text-base font-medium leading-relaxed break-words">
                    {block.equation}
                  </div>
                  {block.note && <div className="text-xs text-slate-300 pt-1">{block.note}</div>}
                </div>
              );
            }
            if (block.type === 'note') {
              return (
                <div key={idx} className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-950 leading-relaxed">
                  <span className="font-semibold">{block.label}: </span>
                  {block.text}
                </div>
              );
            }
            if (block.type === 'table') {
              return (
                <div key={idx} className="border border-slate-200 rounded-xl overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                      <tr>
                        {block.headers.map((h) => (
                          <th key={h} className="px-4 py-3 font-semibold whitespace-nowrap">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {block.rows.map((r, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-50/70">
                          {r.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3 leading-relaxed align-top ${
                                cIdx === 0 ? 'font-medium text-slate-900' : 'text-slate-700'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            }
            if (block.type === 'grid') {
              return (
                <div
                  key={idx}
                  className={`grid grid-cols-1 gap-4 ${
                    block.columns === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
                  }`}
                >
                  {block.items.map((item) => (
                    <div
                      key={item.title}
                      className="bg-slate-50/80 border border-slate-200/90 rounded-xl p-4 space-y-1.5"
                    >
                      <div className="text-sm font-semibold text-slate-900">{item.title}</div>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                      {item.sub && <p className="text-xs text-slate-500 pt-1">{item.sub}</p>}
                    </div>
                  ))}
                </div>
              );
            }
            if (block.type === 'reaction') {
              return (
                <div key={idx} className="border border-slate-200 rounded-xl p-5 bg-white space-y-3">
                  <div className="text-sm font-semibold text-slate-900">{block.title}</div>
                  <div className="font-mono text-xs sm:text-sm bg-slate-50 border border-slate-200/80 rounded-lg p-3.5 text-slate-800 space-y-1.5">
                    <div>{block.reactants}</div>
                    <div className="text-blue-700 font-medium">→ [{block.conditions}]</div>
                    <div className="font-semibold text-slate-900">{block.products}</div>
                  </div>
                  {block.mechanism && (
                    <p className="text-xs text-slate-600 leading-relaxed">{block.mechanism}</p>
                  )}
                </div>
              );
            }
            if (block.type === 'lab-link') {
              return (
                <div
                  key={idx}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-slate-200 bg-slate-50 rounded-xl p-4"
                >
                  <div className="flex items-start gap-3">
                    <FlaskConical className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-semibold text-slate-900">{block.title}</div>
                      <p className="text-xs text-slate-600 mt-0.5">{block.description}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenLab(block.labId)}
                    className="px-4 py-2 text-xs font-medium bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Open Lab
                  </button>
                </div>
              );
            }
            if (block.type === 'monomer-exercise') {
              return <MonomerExerciseBlock key={idx} rows={block.rows} />;
            }
            return null;
          })}
        </div>

        {/* Inline Quick Check */}
        <QuickCheckCard lesson={lesson} />

        {/* Footer Controls */}
        <footer className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-t border-slate-200 pt-6">
          <button
            type="button"
            onClick={() => onToggleComplete(lesson.id)}
            className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isDone
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900 hover:bg-emerald-100'
                : 'bg-slate-900 border-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {isDone ? 'Lesson Mastered' : 'Mark Lesson Mastered'}
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={!prevLesson}
              onClick={() => prevLesson && onSelectLesson(prevLesson.id)}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </button>
            <button
              type="button"
              disabled={!nextLesson}
              onClick={() => nextLesson && onSelectLesson(nextLesson.id)}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium bg-white border border-slate-200 text-slate-900 rounded-lg hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
            >
              Next
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </footer>
      </article>
    </div>
  );
}

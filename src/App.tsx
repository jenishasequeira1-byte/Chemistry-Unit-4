/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { LearnView } from './components/LearnView';
import { NotesView } from './components/NotesView';
import { OverviewView } from './components/OverviewView';
import { QuizView } from './components/QuizView';
import { RecallView } from './components/RecallView';
import { LabsView } from './components/labs/LabsView';
import { LESSONS } from './data/lessons';
import type {
  AppView,
  CardRating,
  LabId,
  ModuleId,
  QuizAttempt,
  StudyProgress,
} from './types/curriculum';

const STORAGE_KEY = 'unit4-atlas-progress-v1';

const EMPTY_PROGRESS: StudyProgress = {
  completedLessons: [],
  cardRatings: {},
  quizHistory: [],
  lastLessonId: LESSONS[0].id,
};

function loadProgress(): StudyProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudyProgress>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      cardRatings: parsed.cardRatings && typeof parsed.cardRatings === 'object' ? parsed.cardRatings : {},
      quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory : [],
      lastLessonId: typeof parsed.lastLessonId === 'string' ? parsed.lastLessonId : LESSONS[0].id,
    };
  } catch {
    return EMPTY_PROGRESS;
  }
}

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'learn', label: 'Learn' },
  { id: 'labs', label: 'Labs' },
  { id: 'recall', label: 'Flashcards' },
  { id: 'notes', label: 'PDF Notes' },
];

export default function App() {
  const [view, setView] = useState<AppView>('overview');
  const [activeLessonId, setActiveLessonId] = useState<string>(LESSONS[0].id);
  const [activeLabId, setActiveLabId] = useState<LabId>('spr-bandgap');
  const [activePdfId, setActivePdfId] = useState<ModuleId>('nanomaterials');
  const [quizModuleFilter, setQuizModuleFilter] = useState<ModuleId | 'all'>('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [progress, setProgress] = useState<StudyProgress>(() => loadProgress());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota errors
    }
  }, [progress]);

  const navigate = (next: AppView) => {
    setView(next);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLesson = (lessonId: string) => {
    setActiveLessonId(lessonId);
    setProgress((prev) => ({ ...prev, lastLessonId: lessonId }));
    navigate('learn');
  };

  const handleToggleComplete = (lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      return {
        ...prev,
        completedLessons: exists
          ? prev.completedLessons.filter((id) => id !== lessonId)
          : [...prev.completedLessons, lessonId],
      };
    });
  };

  const handleRateCard = (cardId: string, rating: CardRating) => {
    setProgress((prev) => ({
      ...prev,
      cardRatings: { ...prev.cardRatings, [cardId]: rating },
    }));
  };

  const handleRecordAttempt = (attempt: QuizAttempt) => {
    setProgress((prev) => ({
      ...prev,
      quizHistory: [attempt, ...prev.quizHistory].slice(0, 20),
    }));
  };

  const handleOpenLab = (labId: LabId) => {
    setActiveLabId(labId);
    navigate('labs');
  };

  const handleOpenNotes = (moduleId: ModuleId) => {
    setActivePdfId(moduleId);
    navigate('notes');
  };

  const handleStartQuiz = (moduleFilter: ModuleId | 'all') => {
    setQuizModuleFilter(moduleFilter);
    navigate('quiz');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single wordmark */}
          <button
            type="button"
            onClick={() => navigate('overview')}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Unit 4 Atlas
          </button>

          {/* Zone 2: 5 clean text nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            {NAV_ITEMS.map((item) => {
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-slate-900 border-slate-900'
                      : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action (+ mobile menu toggle) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleStartQuiz('all')}
              className="px-4 py-2 text-xs font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Start Quiz
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`text-left px-3 py-2.5 text-sm font-medium rounded-lg ${
                  view === item.id ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {view === 'overview' && (
          <OverviewView
            progress={progress}
            onNavigate={navigate}
            onOpenLesson={handleOpenLesson}
            onOpenLab={handleOpenLab}
            onStartQuiz={handleStartQuiz}
            onOpenNotes={handleOpenNotes}
          />
        )}

        {view === 'learn' && (
          <LearnView
            activeLessonId={activeLessonId}
            completedLessons={progress.completedLessons}
            onSelectLesson={handleOpenLesson}
            onToggleComplete={handleToggleComplete}
            onOpenLab={handleOpenLab}
            onOpenNotes={handleOpenNotes}
          />
        )}

        {view === 'labs' && <LabsView activeLab={activeLabId} onSelectLab={setActiveLabId} />}

        {view === 'recall' && (
          <RecallView cardRatings={progress.cardRatings} onRateCard={handleRateCard} />
        )}

        {view === 'quiz' && (
          <QuizView
            initialModuleFilter={quizModuleFilter}
            quizHistory={progress.quizHistory}
            onRecordAttempt={handleRecordAttempt}
          />
        )}

        {view === 'notes' && <NotesView activePdfId={activePdfId} onSelectPdf={setActivePdfId} />}
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-slate-200 bg-white mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>Unit 4 Atlas · Nanomaterials, Polymers &amp; Green Chemistry</span>
          <span>Progress is saved automatically in your browser.</span>
        </div>
      </footer>
    </div>
  );
}

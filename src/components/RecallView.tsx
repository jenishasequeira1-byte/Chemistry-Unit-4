import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCw, Shuffle } from 'lucide-react';
import { FLASHCARDS } from '../data/flashcards';
import { MODULES } from '../data/lessons';
import type { CardRating, ModuleId } from '../types/curriculum';

type DeckFilter = 'all' | ModuleId | 'needs-review';

interface RecallViewProps {
  cardRatings: Record<string, CardRating>;
  onRateCard: (cardId: string, rating: CardRating) => void;
}

export function RecallView({ cardRatings, onRateCard }: RecallViewProps) {
  const [filter, setFilter] = useState<DeckFilter>('all');
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const deck = useMemo(() => {
    const base = FLASHCARDS.filter((card) => {
      if (filter === 'all') return true;
      if (filter === 'needs-review') return cardRatings[card.id] !== 'mastered';
      return card.moduleId === filter;
    });
    if (shuffleSeed === 0) return base;
    // deterministic Fisher-Yates shuffle
    const copy = [...base];
    let s = shuffleSeed;
    for (let i = copy.length - 1; i > 0; i--) {
      s = (s * 1664525 + 1013904223) % 4294967296;
      const j = s % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [filter, cardRatings, shuffleSeed]);

  const safeIndex = deck.length > 0 ? Math.min(index, deck.length - 1) : 0;
  const activeCard = deck[safeIndex];

  const handleNext = useCallback(() => {
    setFlipped(false);
    setIndex((prev) => (deck.length > 0 ? (prev + 1) % deck.length : 0));
  }, [deck.length]);

  const handlePrev = useCallback(() => {
    setFlipped(false);
    setIndex((prev) => (deck.length > 0 ? (prev - 1 + deck.length) % deck.length : 0));
  }, [deck.length]);

  const handleRate = useCallback(
    (rating: CardRating) => {
      if (!activeCard) return;
      onRateCard(activeCard.id, rating);
      setFlipped(false);
      setIndex((prev) => (deck.length > 1 ? (prev + 1) % deck.length : 0));
    },
    [activeCard, onRateCard, deck.length]
  );

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === '1' && flipped) {
        handleRate('again');
      } else if (e.key === '2' && flipped) {
        handleRate('good');
      } else if (e.key === '3' && flipped) {
        handleRate('mastered');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [flipped, handleNext, handlePrev, handleRate]);

  const masteredTotal = FLASHCARDS.filter((c) => cardRatings[c.id] === 'mastered').length;
  const reviewTotal = FLASHCARDS.filter((c) => cardRatings[c.id] === 'again').length;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Active Recall Flashcards</h1>
          <p className="text-sm text-slate-600 mt-1">
            {masteredTotal} of {FLASHCARDS.length} mastered · {reviewTotal} flagged to review again
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setShuffleSeed((s) => s + 1);
            setIndex(0);
            setFlipped(false);
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-white border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Shuffle className="w-3.5 h-3.5" />
          Shuffle Deck
        </button>
      </div>

      {/* Filter Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {[
          { id: 'all' as DeckFilter, label: `All (${FLASHCARDS.length})` },
          { id: 'nanomaterials' as DeckFilter, label: 'Nanomaterials' },
          { id: 'polymers' as DeckFilter, label: 'Polymers' },
          { id: 'green-chemistry' as DeckFilter, label: 'Green Chemistry' },
          { id: 'needs-review' as DeckFilter, label: 'Unmastered' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              setFilter(tab.id);
              setIndex(0);
              setFlipped(false);
            }}
            className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              filter === tab.id
                ? 'bg-slate-900 text-white'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {!activeCard ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
          <div className="text-lg font-semibold text-slate-900">Every card in this filter is mastered</div>
          <p className="text-sm text-slate-600">Switch to “All” to keep reviewing your full Unit 4 deck.</p>
          <button
            type="button"
            onClick={() => setFilter('all')}
            className="mt-2 px-4 py-2 text-xs font-medium bg-slate-900 text-white rounded-lg cursor-pointer"
          >
            Show All Cards
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Card Stage */}
          <div className="flip-stage">
            <div
              role="button"
              tabIndex={0}
              onClick={() => setFlipped((f) => !f)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') setFlipped((f) => !f);
              }}
              aria-label="Flip flashcard"
              className={`flip-card-inner min-h-[300px] cursor-pointer ${flipped ? 'is-flipped' : ''}`}
            >
              {/* Front */}
              <div className="flip-face bg-white border border-slate-200 rounded-2xl p-8 flex flex-col justify-between min-h-[300px]">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>
                    {MODULES.find((m) => m.id === activeCard.moduleId)?.title} · {activeCard.topic}
                  </span>
                  <span className="font-mono tabular-nums">
                    {safeIndex + 1} / {deck.length}
                  </span>
                </div>
                <div className="py-6 text-center">
                  <div className="text-xl sm:text-2xl font-medium text-slate-900 leading-snug max-w-xl mx-auto">
                    {activeCard.front}
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>
                    {cardRatings[activeCard.id] === 'mastered'
                      ? 'Status: Mastered'
                      : cardRatings[activeCard.id] === 'again'
                      ? 'Status: Review Again'
                      : 'Status: New'}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <RotateCw className="w-3.5 h-3.5" />
                    Click or press Space to reveal
                  </span>
                </div>
              </div>

              {/* Back */}
              <div className="flip-face flip-face-back absolute inset-0 bg-slate-900 text-white border border-slate-800 rounded-2xl p-8 flex flex-col justify-between min-h-[300px]">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Answer · {activeCard.topic}</span>
                  <span className="font-mono tabular-nums">
                    {safeIndex + 1} / {deck.length}
                  </span>
                </div>
                <div className="py-6 text-left sm:text-center">
                  <div className="text-base sm:text-lg text-slate-100 leading-relaxed whitespace-pre-line max-w-xl mx-auto">
                    {activeCard.back}
                  </div>
                </div>
                <div className="text-xs text-slate-400 text-center">
                  Rate below or press 1 (Again) · 2 (Good) · 3 (Mastered)
                </div>
              </div>
            </div>
          </div>

          {/* Action Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex items-center gap-1 px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-700 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Prev
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1 px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-700 cursor-pointer"
              >
                Next
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => handleRate('again')}
                className="flex-1 sm:flex-none px-4 py-2 text-sm font-medium bg-red-50 text-red-800 border border-red-200 rounded-lg hover:bg-red-100 cursor-pointer"
              >
                Again
              </button>
              <button
                type="button"
                onClick={() => handleRate('good')}
                className="flex-1 sm:flex-none px-4 py-2 text-sm font-medium bg-blue-50 text-blue-800 border border-blue-200 rounded-lg hover:bg-blue-100 cursor-pointer"
              >
                Good
              </button>
              <button
                type="button"
                onClick={() => handleRate('mastered')}
                className="flex-1 sm:flex-none px-4 py-2 text-sm font-medium bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 cursor-pointer"
              >
                Mastered
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

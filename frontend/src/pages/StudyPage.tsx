import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Clock,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import { useFlashcardStore } from '../stores/useFlashcardStore';
import { useStudyStore } from '../stores/useStudyStore';
import { updateCardWithFSRS } from '../utils/fsrsSpacedRepetition';
import { VisualFlashcard } from '../components/flashcard/VisualFlashcard';
import { Flashcard } from '../types';

export const StudyPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const deckIdParam = searchParams.get('deckId');

  const { decks, currentDeck, updateCard } = useFlashcardStore();
  const {
    currentCardIndex,
    isFlipped,
    studyTimeSeconds,
    nextCard,
    prevCard,
    flipCard,
    recordRating,
    startTimer,
    stopTimer,
    tickTimer,
  } = useStudyStore();

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportText, setReportText] = useState('');
  const [reportSubmitted, setReportSubmitted] = useState(false);

  const activeDeck = decks.find((d) => d.id === deckIdParam) || currentDeck || decks[0];
  const cards = activeDeck?.cards || [];
  const currentCard: Flashcard | undefined = cards[currentCardIndex];

  useEffect(() => {
    startTimer();
    const interval = setInterval(() => {
      tickTimer();
    }, 1000);
    return () => {
      clearInterval(interval);
      stopTimer();
    };
  }, []);

  const handleNextCard = () => {
    nextCard(cards.length);
  };

  const handleRating = (rating: 'Again' | 'Hard' | 'Good' | 'Easy') => {
    if (!currentCard || !activeDeck) return;
    const updated = updateCardWithFSRS(currentCard, rating);
    updateCard(activeDeck.id, currentCard.id, updated);
    recordRating(rating);
    handleNextCard();
  };

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainingSecs.toString().padStart(2, '0')}`;
  };

  if (!activeDeck || cards.length === 0) {
    return (
      <div className="text-center py-20 space-y-4 max-w-md mx-auto">
        <h2 className="text-2xl font-bold text-textPrimary">No Flashcards Available</h2>
        <p className="text-sm text-textSecondary">Please select or generate a flashcard deck to study.</p>
        <button
          onClick={() => navigate('/generate')}
          className="bg-teal-600 hover:bg-teal-700 text-white font-bold px-6 py-3 rounded-xl text-xs shadow-md"
        >
          Generate Deck
        </button>
      </div>
    );
  }

  return (
    <div className={`space-y-6 max-w-4xl mx-auto py-4 ${isFullscreen ? 'fixed inset-0 z-50 bg-pageBg p-8 overflow-y-auto max-w-none' : ''}`}>
      {/* Header Bar */}
      <div className="bg-white border border-borderLight rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-card-soft">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => navigate('/library')}
            className="p-2 rounded-xl text-textSecondary hover:text-textPrimary hover:bg-mutedBg transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-base font-bold text-textPrimary leading-tight line-clamp-1">{activeDeck.title}</h1>
            <p className="text-xs text-teal-700 font-semibold">{activeDeck.bodySystem} System • {cards.length} Cards</p>
          </div>
        </div>

        <div className="flex items-center space-x-6 text-xs text-textSecondary">
          <div className="flex items-center space-x-1.5 bg-pageBg px-3 py-1.5 rounded-lg border border-borderLight">
            <Clock className="w-4 h-4 text-teal-600" />
            <span className="font-mono font-bold text-textPrimary">{formatTimer(studyTimeSeconds)}</span>
          </div>

          <span className="font-semibold text-textPrimary">Card {currentCardIndex + 1} of {cards.length}</span>

          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-1.5 rounded-lg text-textSecondary hover:text-textPrimary hover:bg-mutedBg transition"
            title="Toggle Fullscreen Study Mode"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-mutedBg rounded-full h-2 overflow-hidden border border-borderLight">
        <div
          className="bg-teal-600 h-full transition-all duration-300"
          style={{ width: `${((currentCardIndex + 1) / cards.length) * 100}%` }}
        />
      </div>

      {/* Render Visual Flashcard Component */}
      {currentCard && (
        <VisualFlashcard
          card={currentCard}
          isFlipped={isFlipped}
          onFlip={flipCard}
          cardNumber={currentCardIndex + 1}
          totalCards={cards.length}
          onReportIssue={() => setReportModalOpen(true)}
        />
      )}

      {/* FSRS Difficulty Rating Controls */}
      {isFlipped && (
        <div className="space-y-2 pt-2">
          <p className="text-center text-xs font-semibold text-textSecondary">Rate recall difficulty (FSRS Scheduling):</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <button
              onClick={() => handleRating('Again')}
              className="bg-red-50 border border-red-200 hover:bg-red-100 text-red-700 font-bold py-3 px-4 rounded-xl text-xs transition text-center"
            >
              <div>Again (1)</div>
              <div className="text-[10px] font-normal text-red-600">&lt; 1 Day</div>
            </button>

            <button
              onClick={() => handleRating('Hard')}
              className="bg-amber-50 border border-amber-200 hover:bg-amber-100 text-amber-800 font-bold py-3 px-4 rounded-xl text-xs transition text-center"
            >
              <div>Hard (2)</div>
              <div className="text-[10px] font-normal text-amber-700">1–2 Days</div>
            </button>

            <button
              onClick={() => handleRating('Good')}
              className="bg-teal-50 border border-teal-200 hover:bg-teal-100 text-teal-800 font-bold py-3 px-4 rounded-xl text-xs transition text-center"
            >
              <div>Good (3)</div>
              <div className="text-[10px] font-normal text-teal-700">3–5 Days</div>
            </button>

            <button
              onClick={() => handleRating('Easy')}
              className="bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-emerald-800 font-bold py-3 px-4 rounded-xl text-xs transition text-center"
            >
              <div>Easy (4)</div>
              <div className="text-[10px] font-normal text-emerald-700">7+ Days</div>
            </button>
          </div>
        </div>
      )}

      {/* Previous / Next Controls */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={prevCard}
          disabled={currentCardIndex === 0}
          className="flex items-center space-x-1.5 bg-white hover:bg-mutedBg disabled:opacity-40 text-textPrimary font-bold text-xs px-4 py-2.5 rounded-xl border border-borderLight transition"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        <button
          onClick={() => currentCard && navigate(`/studio?cardId=${currentCard.id}`)}
          className="text-xs font-bold text-teal-700 hover:underline"
        >
          Open in Studio
        </button>

        <button
          onClick={handleNextCard}
          disabled={currentCardIndex === cards.length - 1}
          className="flex items-center space-x-1.5 bg-teal-600 hover:bg-teal-700 disabled:opacity-40 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition"
        >
          <span>Next</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Report Modal */}
      {reportModalOpen && (
        <div className="fixed inset-0 z-50 bg-textPrimary/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-borderLight rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold text-textPrimary flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              <span>Report Anatomical Inaccuracy</span>
            </h3>

            {reportSubmitted ? (
              <div className="bg-teal-50 border border-teal-200 text-teal-800 p-4 rounded-xl text-xs flex items-center space-x-2">
                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0" />
                <span>Thank you! Report submitted for medical reviewer audit.</span>
              </div>
            ) : (
              <textarea
                value={reportText}
                onChange={(e) => setReportText(e.target.value)}
                placeholder="Details regarding inaccurate structure description..."
                className="w-full bg-pageBg border border-borderLight rounded-xl p-3 text-xs text-textPrimary focus:outline-none focus:border-teal-600 h-28"
              />
            )}

            <div className="flex justify-end space-x-3 pt-2">
              <button
                onClick={() => {
                  setReportModalOpen(false);
                  setReportSubmitted(false);
                }}
                className="px-4 py-2 bg-pageBg hover:bg-mutedBg text-textSecondary font-bold text-xs rounded-xl border border-borderLight"
              >
                Close
              </button>
              {!reportSubmitted && (
                <button
                  onClick={() => setReportSubmitted(true)}
                  className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl shadow-md"
                >
                  Submit Report
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
  RotateCw,
  Volume2,
  Bookmark,
  Heart,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  AlertTriangle,
  Clock,
  Sparkles,
  Layers,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';
import { useFlashcardStore } from '../stores/useFlashcardStore';
import { useStudyStore } from '../stores/useStudyStore';
import { useUIStore } from '../stores/useUIStore';
import { updateCardWithFSRS } from '../utils/fsrsSpacedRepetition';
import { Flashcard } from '../types';

export const StudyPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const deckIdParam = searchParams.get('deckId');

  const { decks, currentDeck, setCurrentDeck, updateCard } = useFlashcardStore();
  const {
    currentCardIndex,
    isFlipped,
    studyTimeSeconds,
    cardsStudied,
    againCount,
    hardCount,
    goodCount,
    easyCount,
    isTimerActive,
    bookmarkedCardIds,
    favoriteCardIds,
    nextCard,
    prevCard,
    flipCard,
    resetFlip,
    recordRating,
    startTimer,
    stopTimer,
    tickTimer,
    resetStudySession,
    toggleBookmark,
    toggleFavorite,
  } = useStudyStore();

  const { isSpeechEnabled } = useUIStore();
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportText, setReportText] = useState('');
  const [reportSubmitted, setReportSubmitted] = useState(false);

  // Load deck based on URL param or fallback to first available deck
  const activeDeck = decks.find((d) => d.id === deckIdParam) || currentDeck || decks[0];
  const cards = activeDeck?.cards || [];
  const currentCard: Flashcard | undefined = cards[currentCardIndex];

  // Timer effect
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

  // Keyboard navigation shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (reportModalOpen) return;
      if (e.code === 'Space') {
        e.preventDefault();
        flipCard();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        handleNextCard();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        prevCard();
      } else if (e.key === '1') {
        handleRating('Again');
      } else if (e.key === '2') {
        handleRating('Hard');
      } else if (e.key === '3') {
        handleRating('Good');
      } else if (e.key === '4') {
        handleRating('Easy');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentCardIndex, cards.length, isFlipped, reportModalOpen]);

  const handleNextCard = () => {
    nextCard(cards.length);
  };

  const handleRating = (rating: 'Again' | 'Hard' | 'Good' | 'Easy') => {
    if (!currentCard || !activeDeck) return;

    // FSRS Update
    const updated = updateCardWithFSRS(currentCard, rating);
    updateCard(activeDeck.id, currentCard.id, updated);
    recordRating(rating);
    handleNextCard();
  };

  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainingSecs.toString().padStart(2, '0')}`;
  };

  if (!activeDeck || cards.length === 0) {
    return (
      <div className="text-center py-20 space-y-4">
        <h2 className="text-2xl font-bold text-white">No Flashcards Available</h2>
        <p className="text-sm text-slate-400">Please generate or select a flashcard deck to study.</p>
        <button
          onClick={() => navigate('/generate')}
          className="bg-turquoise-500 text-navy-900 font-bold px-6 py-2.5 rounded-xl text-sm"
        >
          Generate Deck
        </button>
      </div>
    );
  }

  const isBookmarked = currentCard ? bookmarkedCardIds.includes(currentCard.id) : false;
  const isFavorite = currentCard ? favoriteCardIds.includes(currentCard.id) : false;

  return (
    <div className={`space-y-6 max-w-4xl mx-auto py-2 ${isFullscreen ? 'fixed inset-0 z-50 bg-navy-900 p-8 overflow-y-auto max-w-none' : ''}`}>
      {/* Header Controls & Progress */}
      <div className="bg-navy-800/80 border border-navy-700/80 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => navigate('/library')}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-navy-700 transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-base font-bold text-white line-clamp-1">{activeDeck.title}</h1>
            <p className="text-xs text-turquoise-400 font-semibold">{activeDeck.bodySystem} System • {cards.length} Cards</p>
          </div>
        </div>

        {/* Timer & Counters */}
        <div className="flex items-center space-x-6 text-xs text-slate-300">
          <div className="flex items-center space-x-1.5 bg-navy-900 px-3 py-1.5 rounded-lg border border-navy-700">
            <Clock className="w-4 h-4 text-turquoise-400" />
            <span className="font-mono font-bold">{formatTimer(studyTimeSeconds)}</span>
          </div>

          <div className="flex items-center space-x-1 font-semibold">
            <span>Card {currentCardIndex + 1} of {cards.length}</span>
          </div>

          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-navy-700 transition"
            title="Toggle Fullscreen Study Mode"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-navy-800 rounded-full h-2 overflow-hidden border border-navy-700">
        <div
          className="bg-gradient-to-r from-turquoise-500 to-electric-500 h-full transition-all duration-300"
          style={{ width: `${((currentCardIndex + 1) / cards.length) * 100}%` }}
        />
      </div>

      {/* Flashcard Component */}
      {currentCard && (
        <div className="space-y-6">
          <div
            onClick={flipCard}
            className={`min-h-[420px] w-full rounded-3xl p-6 sm:p-8 border transition-all duration-300 cursor-pointer bg-navy-800/90 shadow-2xl flex flex-col justify-between relative overflow-hidden ${
              isFlipped ? 'border-turquoise-500/60 shadow-glow-turquoise' : 'border-navy-700 hover:border-slate-500'
            }`}
          >
            {/* Card Badge Header */}
            <div className="flex items-center justify-between text-xs text-slate-400 z-10">
              <div className="flex items-center space-x-2">
                <span className="bg-turquoise-500/10 border border-turquoise-500/30 text-turquoise-300 text-[11px] font-bold px-3 py-1 rounded-full">
                  {currentCard.questionType}
                </span>
                <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">
                  {currentCard.difficulty}
                </span>
              </div>

              <div className="flex items-center space-x-2" onClick={(e) => e.stopPropagation()}>
                <button
                  onClick={() => currentCard && speakText(isFlipped ? currentCard.answer : currentCard.question)}
                  className="p-2 rounded-lg text-slate-400 hover:text-turquoise-400 hover:bg-navy-700 transition"
                  title="Pronounce Text"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => toggleBookmark(currentCard.id)}
                  className={`p-2 rounded-lg transition ${isBookmarked ? 'text-amber-400 fill-amber-400' : 'text-slate-400 hover:text-white'}`}
                  title="Bookmark Card"
                >
                  <Bookmark className="w-4 h-4" />
                </button>
                <button
                  onClick={() => toggleFavorite(currentCard.id)}
                  className={`p-2 rounded-lg transition ${isFavorite ? 'text-rose-400 fill-rose-400' : 'text-slate-400 hover:text-white'}`}
                  title="Favorite Card"
                >
                  <Heart className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Main Card Content */}
            <div className="py-8 space-y-6 text-center z-10 max-w-2xl mx-auto">
              {!isFlipped ? (
                /* FRONT */
                <div className="space-y-4">
                  {currentCard.imageUrl && (
                    <div className="w-48 h-36 mx-auto rounded-xl overflow-hidden border border-navy-600 shadow-md">
                      <img src={currentCard.imageUrl} alt={currentCard.imageAltText} className="w-full h-full object-cover" />
                    </div>
                  )}
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Question (Front)</span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug">
                    {currentCard.question}
                  </h2>
                  <p className="text-xs text-turquoise-400 font-semibold pt-2">
                    Click card or press <kbd className="bg-navy-900 border border-navy-600 px-1.5 py-0.5 rounded text-white">Space</kbd> to reveal answer
                  </p>
                </div>
              ) : (
                /* BACK */
                <div className="space-y-4 text-left">
                  <span className="text-xs font-bold uppercase tracking-wider text-turquoise-400">Answer (Back)</span>
                  <h2 className="text-2xl font-bold text-white">{currentCard.answer}</h2>

                  <div className="space-y-3 pt-2 text-xs text-slate-300">
                    <p className="leading-relaxed bg-navy-900/60 border border-navy-700/60 p-3 rounded-xl">
                      <strong className="text-white">Explanation:</strong> {currentCard.explanation}
                    </p>

                    {currentCard.anatomicalLocation && (
                      <p><strong className="text-turquoise-300">Location:</strong> {currentCard.anatomicalLocation}</p>
                    )}
                    {currentCard.primaryFunction && (
                      <p><strong className="text-turquoise-300">Primary Function:</strong> {currentCard.primaryFunction}</p>
                    )}
                    {currentCard.origin && (
                      <p><strong className="text-amber-300">Origin:</strong> {currentCard.origin} | <strong className="text-amber-300">Insertion:</strong> {currentCard.insertion}</p>
                    )}
                    {currentCard.clinicalRelevance && (
                      <div className="bg-rose-500/10 border border-rose-500/30 text-rose-300 p-3 rounded-xl font-medium">
                        <strong>Clinical Significance:</strong> {currentCard.clinicalRelevance}
                      </div>
                    )}
                    {currentCard.mnemonic && (
                      <div className="bg-purple-500/10 border border-purple-500/30 text-purple-300 p-3 rounded-xl font-medium">
                        <strong>Mnemonic Aid:</strong> {currentCard.mnemonic}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Controls */}
            <div className="flex items-center justify-between text-xs text-slate-400 pt-4 border-t border-navy-700/60 z-10">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setReportModalOpen(true);
                }}
                className="flex items-center space-x-1 text-slate-400 hover:text-red-400 transition"
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Report Issue</span>
              </button>
              <div className="flex items-center space-x-1 text-turquoise-400 font-semibold">
                <RotateCw className="w-3.5 h-3.5" />
                <span>{isFlipped ? 'Flipped' : 'Click to Flip'}</span>
              </div>
            </div>
          </div>

          {/* FSRS Difficulty Rating Buttons */}
          {isFlipped && (
            <div className="space-y-2">
              <p className="text-center text-xs font-semibold text-slate-400">Rate your recall difficulty (FSRS Scheduling):</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <button
                  onClick={() => handleRating('Again')}
                  className="bg-red-500/15 border border-red-500/40 hover:bg-red-500/30 text-red-300 font-bold py-3 px-4 rounded-xl text-xs transition space-y-0.5 text-center"
                >
                  <div>Again (1)</div>
                  <div className="text-[10px] font-normal text-red-400">&lt; 1 Day</div>
                </button>

                <button
                  onClick={() => handleRating('Hard')}
                  className="bg-amber-500/15 border border-amber-500/40 hover:bg-amber-500/30 text-amber-300 font-bold py-3 px-4 rounded-xl text-xs transition space-y-0.5 text-center"
                >
                  <div>Hard (2)</div>
                  <div className="text-[10px] font-normal text-amber-400">1–2 Days</div>
                </button>

                <button
                  onClick={() => handleRating('Good')}
                  className="bg-turquoise-500/15 border border-turquoise-500/40 hover:bg-turquoise-500/30 text-turquoise-300 font-bold py-3 px-4 rounded-xl text-xs transition space-y-0.5 text-center"
                >
                  <div>Good (3)</div>
                  <div className="text-[10px] font-normal text-turquoise-400">3–5 Days</div>
                </button>

                <button
                  onClick={() => handleRating('Easy')}
                  className="bg-emerald-500/15 border border-emerald-500/40 hover:bg-emerald-500/30 text-emerald-300 font-bold py-3 px-4 rounded-xl text-xs transition space-y-0.5 text-center"
                >
                  <div>Easy (4)</div>
                  <div className="text-[10px] font-normal text-emerald-400">7+ Days</div>
                </button>
              </div>
            </div>
          )}

          {/* Previous / Next Navigation Bar */}
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={prevCard}
              disabled={currentCardIndex === 0}
              className="flex items-center space-x-1.5 bg-navy-800 hover:bg-navy-700 disabled:opacity-40 text-white font-semibold text-xs px-4 py-2.5 rounded-xl border border-navy-700 transition"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <button
              onClick={() => navigate(`/studio?cardId=${currentCard.id}`)}
              className="text-xs font-semibold text-turquoise-400 hover:underline"
            >
              Customize in Studio
            </button>

            <button
              onClick={handleNextCard}
              disabled={currentCardIndex === cards.length - 1}
              className="flex items-center space-x-1.5 bg-turquoise-500 hover:bg-turquoise-400 disabled:opacity-40 text-navy-900 font-bold text-xs px-4 py-2.5 rounded-xl shadow-glow-turquoise transition"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Report Issue Modal */}
      {reportModalOpen && (
        <div className="fixed inset-0 z-50 bg-navy-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-navy-900 border border-navy-700 rounded-2xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              <span>Report Anatomical Inaccuracy</span>
            </h3>
            <p className="text-xs text-slate-300">
              Help us maintain medical accuracy. Describe any errors in nerve origins, muscle attachments, blood supply, or phrasing.
            </p>

            {reportSubmitted ? (
              <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 p-4 rounded-xl text-xs flex items-center space-x-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>Thank you! Report submitted for medical reviewer audit.</span>
              </div>
            ) : (
              <textarea
                value={reportText}
                onChange={(e) => setReportText(e.target.value)}
                placeholder="Details regarding inaccurate structure description..."
                className="w-full bg-navy-800 border border-navy-600 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-turquoise-400 h-28"
              />
            )}

            <div className="flex justify-end space-x-3 pt-2">
              <button
                onClick={() => {
                  setReportModalOpen(false);
                  setReportSubmitted(false);
                }}
                className="px-4 py-2 bg-navy-800 hover:bg-navy-700 text-slate-300 font-semibold text-xs rounded-xl"
              >
                Close
              </button>
              {!reportSubmitted && (
                <button
                  onClick={() => setReportSubmitted(true)}
                  className="px-4 py-2 bg-turquoise-500 hover:bg-turquoise-400 text-navy-900 font-bold text-xs rounded-xl"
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

import { create } from 'zustand';
import { Flashcard } from '../types';

interface StudySessionState {
  currentCardIndex: number;
  isFlipped: boolean;
  studyTimeSeconds: number;
  cardsStudied: number;
  againCount: number;
  hardCount: number;
  goodCount: number;
  easyCount: number;
  isTimerActive: boolean;
  bookmarkedCardIds: string[];
  favoriteCardIds: string[];

  // Actions
  nextCard: (totalCards: number) => void;
  prevCard: () => void;
  flipCard: () => void;
  resetFlip: () => void;
  recordRating: (rating: 'Again' | 'Hard' | 'Good' | 'Easy') => void;
  startTimer: () => void;
  stopTimer: () => void;
  tickTimer: () => void;
  resetStudySession: () => void;
  toggleBookmark: (cardId: string) => void;
  toggleFavorite: (cardId: string) => void;
}

export const useStudyStore = create<StudySessionState>((set) => ({
  currentCardIndex: 0,
  isFlipped: false,
  studyTimeSeconds: 0,
  cardsStudied: 0,
  againCount: 0,
  hardCount: 0,
  goodCount: 0,
  easyCount: 0,
  isTimerActive: false,
  bookmarkedCardIds: [],
  favoriteCardIds: [],

  nextCard: (totalCards) =>
    set((state) => ({
      currentCardIndex: Math.min(state.currentCardIndex + 1, totalCards - 1),
      isFlipped: false,
    })),
  prevCard: () =>
    set((state) => ({
      currentCardIndex: Math.max(state.currentCardIndex - 1, 0),
      isFlipped: false,
    })),
  flipCard: () => set((state) => ({ isFlipped: !state.isFlipped })),
  resetFlip: () => set({ isFlipped: false }),
  recordRating: (rating) =>
    set((state) => ({
      cardsStudied: state.cardsStudied + 1,
      againCount: rating === 'Again' ? state.againCount + 1 : state.againCount,
      hardCount: rating === 'Hard' ? state.hardCount + 1 : state.hardCount,
      goodCount: rating === 'Good' ? state.goodCount + 1 : state.goodCount,
      easyCount: rating === 'Easy' ? state.easyCount + 1 : state.easyCount,
    })),
  startTimer: () => set({ isTimerActive: true }),
  stopTimer: () => set({ isTimerActive: false }),
  tickTimer: () => set((state) => ({ studyTimeSeconds: state.studyTimeSeconds + 1 })),
  resetStudySession: () =>
    set({
      currentCardIndex: 0,
      isFlipped: false,
      studyTimeSeconds: 0,
      cardsStudied: 0,
      againCount: 0,
      hardCount: 0,
      goodCount: 0,
      easyCount: 0,
      isTimerActive: true,
    }),
  toggleBookmark: (cardId) =>
    set((state) => ({
      bookmarkedCardIds: state.bookmarkedCardIds.includes(cardId)
        ? state.bookmarkedCardIds.filter((id) => id !== cardId)
        : [...state.bookmarkedCardIds, cardId],
    })),
  toggleFavorite: (cardId) =>
    set((state) => ({
      favoriteCardIds: state.favoriteCardIds.includes(cardId)
        ? state.favoriteCardIds.filter((id) => id !== cardId)
        : [...state.favoriteCardIds, cardId],
    })),
}));

import { create } from 'zustand';
import { Deck, Flashcard, GeneratorConfig } from '../types';
import { SEED_DECKS } from '../services/seedData';

interface FlashcardState {
  decks: Deck[];
  currentDeck: Deck | null;
  activeCard: Flashcard | null;
  generatorConfig: GeneratorConfig;
  isGenerating: boolean;
  searchQuery: string;
  selectedSystemFilter: string;
  setDecks: (decks: Deck[]) => void;
  setCurrentDeck: (deck: Deck | null) => void;
  addDeck: (deck: Deck) => void;
  updateDeck: (deckId: string, updatedDeck: Partial<Deck>) => void;
  deleteDeck: (deckId: string) => void;
  updateCard: (deckId: string, cardId: string, updatedCard: Partial<Flashcard>) => void;
  deleteCard: (deckId: string, cardId: string) => void;
  addCardToDeck: (deckId: string, newCard: Flashcard) => void;
  setGeneratorConfig: (config: Partial<GeneratorConfig>) => void;
  setIsGenerating: (isGenerating: boolean) => void;
  setSearchQuery: (query: string) => void;
  setSelectedSystemFilter: (system: string) => void;
}

const DEFAULT_CONFIG: GeneratorConfig = {
  topic: 'Human Heart & Coronary Circulation',
  bodySystem: 'Cardiovascular',
  anatomicalRegion: 'Thorax',
  cardCount: 10,
  difficulty: 'Intermediate',
  targetAudience: 'Medical & Nursing Students',
  questionFormat: 'Anatomical Identification',
  language: 'English',
  generateIllustrations: true,
  includeClinicalRelevance: true,
  includeMnemonics: true,
  includeReferences: true,
  visualStyle: 'Realistic 3D Medical',
};

export const useFlashcardStore = create<FlashcardState>((set, get) => ({
  decks: SEED_DECKS,
  currentDeck: SEED_DECKS[0] || null,
  activeCard: null,
  generatorConfig: DEFAULT_CONFIG,
  isGenerating: false,
  searchQuery: '',
  selectedSystemFilter: 'All',

  setDecks: (decks) => set({ decks }),
  setCurrentDeck: (deck) => set({ currentDeck: deck }),
  addDeck: (deck) => set((state) => ({ decks: [deck, ...state.decks], currentDeck: deck })),
  updateDeck: (deckId, updatedDeck) =>
    set((state) => ({
      decks: state.decks.map((d) => (d.id === deckId ? { ...d, ...updatedDeck } : d)),
      currentDeck: state.currentDeck?.id === deckId ? { ...state.currentDeck, ...updatedDeck } : state.currentDeck,
    })),
  deleteDeck: (deckId) =>
    set((state) => ({
      decks: state.decks.filter((d) => d.id !== deckId),
      currentDeck: state.currentDeck?.id === deckId ? null : state.currentDeck,
    })),
  updateCard: (deckId, cardId, updatedCard) =>
    set((state) => {
      const updatedDecks = state.decks.map((deck) => {
        if (deck.id !== deckId) return deck;
        const updatedCards = deck.cards.map((card) =>
          card.id === cardId ? { ...card, ...updatedCard } : card
        );
        return { ...deck, cards: updatedCards };
      });
      const current = state.currentDeck;
      const updatedCurrent =
        current && current.id === deckId
          ? {
              ...current,
              cards: current.cards.map((card) =>
                card.id === cardId ? { ...card, ...updatedCard } : card
              ),
            }
          : current;
      return { decks: updatedDecks, currentDeck: updatedCurrent };
    }),
  deleteCard: (deckId, cardId) =>
    set((state) => {
      const updatedDecks = state.decks.map((deck) => {
        if (deck.id !== deckId) return deck;
        const updatedCards = deck.cards.filter((card) => card.id !== cardId);
        return { ...deck, cards: updatedCards, cardCount: updatedCards.length };
      });
      const current = state.currentDeck;
      const updatedCurrent =
        current && current.id === deckId
          ? {
              ...current,
              cards: current.cards.filter((card) => card.id !== cardId),
              cardCount: current.cards.length - 1,
            }
          : current;
      return { decks: updatedDecks, currentDeck: updatedCurrent };
    }),
  addCardToDeck: (deckId, newCard) =>
    set((state) => {
      const updatedDecks = state.decks.map((deck) => {
        if (deck.id !== deckId) return deck;
        return { ...deck, cards: [...deck.cards, newCard], cardCount: deck.cardCount + 1 };
      });
      const current = state.currentDeck;
      const updatedCurrent =
        current && current.id === deckId
          ? { ...current, cards: [...current.cards, newCard], cardCount: current.cardCount + 1 }
          : current;
      return { decks: updatedDecks, currentDeck: updatedCurrent };
    }),
  setGeneratorConfig: (config) =>
    set((state) => ({ generatorConfig: { ...state.generatorConfig, ...config } })),
  setIsGenerating: (isGenerating) => set({ isGenerating }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setSelectedSystemFilter: (selectedSystemFilter) => set({ selectedSystemFilter }),
}));

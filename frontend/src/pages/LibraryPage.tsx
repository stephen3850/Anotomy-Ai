import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Plus,
  Layers,
  Sparkles,
  Filter,
  Trash2,
  Edit,
  Share2,
  BookOpen,
} from 'lucide-react';
import { useFlashcardStore } from '../stores/useFlashcardStore';

export const LibraryPage: React.FC = () => {
  const navigate = useNavigate();
  const { decks, deleteDeck, searchQuery, setSearchQuery, selectedSystemFilter, setSelectedSystemFilter } =
    useFlashcardStore();

  const systems = [
    'All',
    'Cardiovascular',
    'Muscular',
    'Nervous',
    'Skeletal',
    'Respiratory',
    'Digestive',
    'Endocrine',
    'Urinary',
  ];

  const filteredDecks = decks.filter((deck) => {
    const matchesSearch =
      deck.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      deck.topic.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSystem = selectedSystemFilter === 'All' || deck.bodySystem === selectedSystemFilter;
    return matchesSearch && matchesSystem;
  });

  return (
    <div className="space-y-8 py-4 max-w-6xl mx-auto">
      {/* Header & Quick Action */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Saved Flashcard Library</h1>
          <p className="text-sm text-slate-400">Manage, organize, search, and study your custom anatomy decks.</p>
        </div>

        <button
          onClick={() => navigate('/generate')}
          className="flex items-center space-x-2 bg-turquoise-500 hover:bg-turquoise-400 text-navy-900 font-bold text-sm px-5 py-3 rounded-2xl shadow-glow-turquoise transition"
        >
          <Plus className="w-4 h-4" />
          <span>New AI Deck</span>
        </button>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-navy-800/80 border border-navy-700/80 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search decks by topic or title..."
            className="w-full bg-navy-900 border border-navy-700 focus:border-turquoise-400 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none"
          />
        </div>

        {/* System Filter Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
          <Filter className="w-4 h-4 text-slate-400 shrink-0 ml-1" />
          {systems.map((sys) => (
            <button
              key={sys}
              onClick={() => setSelectedSystemFilter(sys)}
              className={`text-xs font-semibold px-3 py-1.5 rounded-xl border transition shrink-0 ${
                selectedSystemFilter === sys
                  ? 'bg-turquoise-500 text-navy-900 border-turquoise-400'
                  : 'bg-navy-900 border-navy-700 text-slate-300 hover:border-slate-500'
              }`}
            >
              {sys}
            </button>
          ))}
        </div>
      </div>

      {/* Decks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDecks.map((deck) => (
          <div
            key={deck.id}
            className="bg-navy-800/80 border border-navy-700/80 rounded-3xl p-6 flex flex-col justify-between hover:border-turquoise-500/50 hover:shadow-card-hover transition space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="bg-turquoise-500/10 border border-turquoise-500/30 text-turquoise-300 text-[10px] font-bold px-2.5 py-1 rounded-full">
                  {deck.bodySystem}
                </span>
                <span className="text-[10px] text-slate-400 font-semibold">{deck.difficulty}</span>
              </div>

              <h2 className="text-lg font-bold text-white line-clamp-2">{deck.title}</h2>
              <p className="text-xs text-slate-300 line-clamp-3">{deck.description}</p>
            </div>

            <div className="pt-4 border-t border-navy-700/60 flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center space-x-1">
                <Layers className="w-3.5 h-3.5 text-slate-400" />
                <span>{deck.cardCount} Flashcards</span>
              </span>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => deleteDeck(deck.id)}
                  className="p-1.5 text-slate-400 hover:text-red-400 transition"
                  title="Delete Deck"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <button
                  onClick={() => navigate(`/study?deckId=${deck.id}`)}
                  className="bg-turquoise-500 hover:bg-turquoise-400 text-navy-900 font-bold px-4 py-2 rounded-xl text-xs transition"
                >
                  Study
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

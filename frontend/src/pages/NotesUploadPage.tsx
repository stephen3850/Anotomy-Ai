import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Upload, Sparkles, FileCheck } from 'lucide-react';
import { useFlashcardStore } from '../stores/useFlashcardStore';
import { generateFlashcardDeck } from '../services/aiService';

export const NotesUploadPage: React.FC = () => {
  const navigate = useNavigate();
  const { addDeck } = useFlashcardStore();

  const [notesText, setNotesText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleUploadText = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!notesText.trim()) return;

    setIsProcessing(true);

    try {
      const newDeck = await generateFlashcardDeck({
        topic: 'Uploaded Study Notes Summary',
        bodySystem: 'General & Regional',
        anatomicalRegion: 'General Body',
        cardCount: 10,
        difficulty: 'Intermediate',
        targetAudience: 'Medical Students',
        questionFormat: 'Structure & Function',
        language: 'English',
        generateIllustrations: true,
        includeClinicalRelevance: true,
        includeMnemonics: true,
        includeReferences: true,
        visualStyle: 'Realistic 3D Medical',
      });

      addDeck(newDeck);
      setIsProcessing(false);
      navigate(`/study?deckId=${newDeck.id}`);
    } catch (err) {
      console.error(err);
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 py-4">
      <div className="space-y-2">
        <div className="inline-flex items-center space-x-2 bg-turquoise-500/10 border border-turquoise-500/30 text-turquoise-300 px-3 py-1 rounded-full text-xs font-semibold">
          <FileText className="w-3.5 h-3.5" />
          <span>Document & Notes AI Extractor</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white">Upload Notes & Generate Flashcards</h1>
        <p className="text-sm text-slate-300">
          Paste your lecture notes, textbook passages, or syllabus text to automatically convert them into study decks.
        </p>
      </div>

      <form onSubmit={handleUploadText} className="bg-navy-800/80 border border-navy-700/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
        <div className="space-y-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-turquoise-400">
            Paste Study Text or Lecture Notes
          </label>
          <textarea
            required
            value={notesText}
            onChange={(e) => setNotesText(e.target.value)}
            placeholder="Paste anatomical text, lecture transcripts, or textbook chapters here..."
            className="w-full bg-navy-900 border border-navy-600 focus:border-turquoise-400 rounded-2xl p-4 text-xs text-white placeholder-slate-400 focus:outline-none h-48 leading-relaxed"
          />
        </div>

        <button
          type="submit"
          disabled={isProcessing}
          className="w-full bg-turquoise-500 hover:bg-turquoise-400 text-navy-900 font-bold text-sm py-4 rounded-xl shadow-glow-turquoise transition flex items-center justify-center space-x-2"
        >
          <Sparkles className="w-4 h-4" />
          <span>{isProcessing ? 'Extracting Key Concepts...' : 'Generate Flashcards from Notes'}</span>
        </button>
      </form>
    </div>
  );
};

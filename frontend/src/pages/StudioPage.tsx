import React, { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Palette,
  Sliders,
  Download,
  FileSpreadsheet,
  FileText,
  Image as ImageIcon,
  Sparkles,
  Type,
  Layout,
  CheckCircle2,
  Copy,
  Layers,
  Eye,
  RotateCcw,
} from 'lucide-react';
import { useFlashcardStore } from '../stores/useFlashcardStore';
import { StudioConfig, Flashcard } from '../types';
import {
  exportElementAsPNG,
  exportDeckAsAnkiCSV,
  exportDeckAsQuizletTSV,
  exportDeckAsPDF,
} from '../utils/exportUtils';

export const StudioPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const cardIdParam = searchParams.get('cardId');
  const { decks, currentDeck } = useFlashcardStore();

  const cardContainerRef = useRef<HTMLDivElement>(null);

  // Find target card or default to seed card
  const activeDeck = currentDeck || decks[0];
  const activeCard: Flashcard =
    activeDeck?.cards.find((c) => c.id === cardIdParam) || activeDeck?.cards[0] || {
      id: 'demo',
      deckId: 'demo',
      title: 'Coronary Circulation',
      topic: 'Heart & Vessels',
      bodySystem: 'Cardiovascular',
      category: 'Anatomical Identification',
      difficulty: 'Intermediate',
      questionType: 'Structure & Function',
      question: 'Which vessel travels down the anterior interventricular sulcus and supplies the left ventricle?',
      answer: 'Left Anterior Descending (LAD) Artery.',
      explanation: 'Also known as the anterior interventricular artery. Occlusion causes anteroseptal myocardial infarction.',
      clinicalRelevance: 'Known clinically as the "Widow Maker" due to high mortality when occluded.',
      tags: ['Heart', 'LAD'],
      reviewStatus: 'Approved',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

  // Editable Card States
  const [cardQuestion, setCardQuestion] = useState(activeCard.question);
  const [cardAnswer, setCardAnswer] = useState(activeCard.answer);
  const [cardExplanation, setCardExplanation] = useState(activeCard.explanation || '');
  const [cardClinical, setCardClinical] = useState(activeCard.clinicalRelevance || '');
  const [viewSide, setViewSide] = useState<'front' | 'back'>('front');

  // Design Config
  const [studioConfig, setStudioConfig] = useState<StudioConfig>({
    theme: 'Dark Anatomy',
    fontFamily: 'Inter',
    fontSize: 'medium',
    textColor: '#FFFFFF',
    backgroundColor: '#0B1120',
    accentColor: '#14B8A6',
    showWatermark: true,
    watermarkText: 'Anatomy Lab AI',
    layoutRatio: '3:4',
  });

  const themes = ['Dark Anatomy', 'Medical', 'Minimalist', 'Social Media', 'Clinical'];

  const handleExportPNG = () => {
    if (cardContainerRef.current) {
      exportElementAsPNG(cardContainerRef.current, `flashcard-${viewSide}.png`);
    }
  };

  const handleExportAnki = () => {
    if (activeDeck) {
      exportDeckAsAnkiCSV(activeDeck.cards, activeDeck.title);
    }
  };

  const handleExportQuizlet = () => {
    if (activeDeck) {
      exportDeckAsQuizletTSV(activeDeck.cards, activeDeck.title);
    }
  };

  const handleExportPDF = () => {
    if (activeDeck) {
      exportDeckAsPDF(activeDeck.cards, activeDeck.title);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 py-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 bg-turquoise-500/10 border border-turquoise-500/30 text-turquoise-300 px-3 py-1 rounded-full text-xs font-semibold mb-2">
            <Palette className="w-3.5 h-3.5" />
            <span>Visual Flashcard Studio</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white">Flashcard Studio & Customizer</h1>
          <p className="text-sm text-slate-300">
            Customize layout, typography, colors, and export high-res flashcards to Anki, Quizlet, or PDF.
          </p>
        </div>

        {/* Quick Export Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleExportPNG}
            className="flex items-center space-x-1.5 bg-turquoise-500 hover:bg-turquoise-400 text-navy-900 font-bold text-xs px-4 py-2.5 rounded-xl shadow-glow-turquoise transition"
          >
            <ImageIcon className="w-4 h-4" />
            <span>Export PNG</span>
          </button>
          <button
            onClick={handleExportPDF}
            className="flex items-center space-x-1.5 bg-navy-800 hover:bg-navy-700 text-white font-semibold text-xs px-4 py-2.5 rounded-xl border border-navy-600 transition"
          >
            <FileText className="w-4 h-4 text-rose-400" />
            <span>Printable PDF</span>
          </button>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Customization Controls (5 cols) */}
        <div className="lg:col-span-5 bg-navy-800/80 border border-navy-700/80 rounded-3xl p-6 space-y-6">
          <h2 className="text-lg font-bold text-white flex items-center space-x-2">
            <Sliders className="w-5 h-5 text-turquoise-400" />
            <span>Card Styling Controls</span>
          </h2>

          {/* Theme Preset Selection */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">Theme Preset</label>
            <div className="grid grid-cols-2 gap-2">
              {themes.map((t) => (
                <button
                  key={t}
                  onClick={() => {
                    const bg =
                      t === 'Medical'
                        ? '#0F172A'
                        : t === 'Minimalist'
                        ? '#1E293B'
                        : t === 'Social Media'
                        ? '#1E1B4B'
                        : t === 'Clinical'
                        ? '#064E3B'
                        : '#0B1120';
                    const accent =
                      t === 'Medical'
                        ? '#3B82F6'
                        : t === 'Minimalist'
                        ? '#94A3B8'
                        : t === 'Social Media'
                        ? '#EC4899'
                        : t === 'Clinical'
                        ? '#10B981'
                        : '#14B8A6';
                    setStudioConfig({ ...studioConfig, theme: t as any, backgroundColor: bg, accentColor: accent });
                  }}
                  className={`p-2.5 rounded-xl border text-xs font-semibold transition text-center ${
                    studioConfig.theme === t
                      ? 'bg-turquoise-500/20 border-turquoise-400 text-turquoise-300'
                      : 'bg-navy-900 border-navy-700 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Edit Card Text */}
          <div className="space-y-4 pt-2 border-t border-navy-700">
            <div className="space-y-1">
              <label className="block text-xs font-bold uppercase tracking-wider text-turquoise-400">Question Text</label>
              <textarea
                value={cardQuestion}
                onChange={(e) => setCardQuestion(e.target.value)}
                className="w-full bg-navy-900 border border-navy-600 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-turquoise-400 h-20"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold uppercase tracking-wider text-turquoise-400">Answer Text</label>
              <textarea
                value={cardAnswer}
                onChange={(e) => setCardAnswer(e.target.value)}
                className="w-full bg-navy-900 border border-navy-600 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-turquoise-400 h-20"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">Explanation</label>
              <textarea
                value={cardExplanation}
                onChange={(e) => setCardExplanation(e.target.value)}
                className="w-full bg-navy-900 border border-navy-600 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-turquoise-400 h-20"
              />
            </div>
          </div>

          {/* Layout Dimensions & Aspect Ratio */}
          <div className="space-y-2 pt-2 border-t border-navy-700">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">Layout Ratio</label>
            <div className="grid grid-cols-4 gap-2">
              {['1:1', '3:4', '9:16', '16:9'].map((ratio) => (
                <button
                  key={ratio}
                  onClick={() => setStudioConfig({ ...studioConfig, layoutRatio: ratio as any })}
                  className={`py-2 rounded-lg border text-xs font-bold transition text-center ${
                    studioConfig.layoutRatio === ratio
                      ? 'bg-turquoise-500/20 border-turquoise-400 text-turquoise-300'
                      : 'bg-navy-900 border-navy-700 text-slate-300'
                  }`}
                >
                  {ratio}
                </button>
              ))}
            </div>
          </div>

          {/* Export Deck Options */}
          <div className="pt-4 border-t border-navy-700 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Deck Export Formats</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={handleExportAnki}
                className="flex items-center justify-center space-x-1.5 p-2.5 bg-navy-900 hover:bg-navy-700 border border-navy-600 rounded-xl text-xs font-semibold text-slate-200 transition"
              >
                <FileSpreadsheet className="w-4 h-4 text-amber-400" />
                <span>Anki (.CSV)</span>
              </button>

              <button
                onClick={handleExportQuizlet}
                className="flex items-center justify-center space-x-1.5 p-2.5 bg-navy-900 hover:bg-navy-700 border border-navy-600 rounded-xl text-xs font-semibold text-slate-200 transition"
              >
                <FileText className="w-4 h-4 text-electric-400" />
                <span>Quizlet (.TSV)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right: Live Canvas Preview (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center space-x-1.5">
              <Eye className="w-4 h-4 text-turquoise-400" />
              <span>Live Card Canvas Preview</span>
            </span>

            {/* Side Switcher (Front vs Back) */}
            <div className="flex items-center bg-navy-800 p-1 rounded-xl border border-navy-700">
              <button
                onClick={() => setViewSide('front')}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                  viewSide === 'front' ? 'bg-turquoise-500 text-navy-900' : 'text-slate-400 hover:text-white'
                }`}
              >
                Front Side
              </button>
              <button
                onClick={() => setViewSide('back')}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                  viewSide === 'back' ? 'bg-turquoise-500 text-navy-900' : 'text-slate-400 hover:text-white'
                }`}
              >
                Back Side
              </button>
            </div>
          </div>

          {/* Renderable HTML Card Box */}
          <div className="flex items-center justify-center p-6 bg-navy-950/60 border border-navy-800 rounded-3xl overflow-auto min-h-[480px]">
            <div
              ref={cardContainerRef}
              style={{
                backgroundColor: studioConfig.backgroundColor,
                borderColor: studioConfig.accentColor,
              }}
              className="w-full max-w-md min-h-[380px] rounded-3xl p-8 border-2 shadow-2xl flex flex-col justify-between transition-all relative overflow-hidden"
            >
              {/* Card Header */}
              <div className="flex items-center justify-between text-xs">
                <span
                  style={{ color: studioConfig.accentColor }}
                  className="font-extrabold uppercase tracking-widest text-[11px]"
                >
                  {activeCard.bodySystem} System
                </span>
                <span className="text-[10px] text-slate-400 font-bold px-2 py-0.5 rounded border border-slate-700">
                  {activeCard.difficulty}
                </span>
              </div>

              {/* Card Body */}
              <div className="py-6 space-y-4 text-left">
                {viewSide === 'front' ? (
                  <div>
                    {activeCard.imageUrl && (
                      <img
                        src={activeCard.imageUrl}
                        alt="Anatomy"
                        className="w-full h-36 object-cover rounded-xl mb-3 border border-slate-700"
                      />
                    )}
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Question</span>
                    <h3 className="text-xl font-bold text-white mt-1 leading-snug">{cardQuestion}</h3>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <span className="text-[10px] uppercase font-bold text-turquoise-400 tracking-wider">Answer</span>
                    <h3 className="text-xl font-bold text-white">{cardAnswer}</h3>
                    {cardExplanation && (
                      <p className="text-xs text-slate-300 leading-relaxed pt-2 border-t border-slate-800">
                        {cardExplanation}
                      </p>
                    )}
                    {cardClinical && (
                      <div className="text-[11px] text-rose-300 bg-rose-950/40 border border-rose-800 p-2.5 rounded-lg">
                        <strong>Clinical Significance:</strong> {cardClinical}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Watermark & Footer */}
              <div className="flex items-center justify-between text-[10px] text-slate-400 pt-3 border-t border-slate-800">
                <span style={{ color: studioConfig.accentColor }} className="font-bold">
                  Anatomy Lab AI Studio
                </span>
                <span>{viewSide === 'front' ? 'Side A (Front)' : 'Side B (Back)'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

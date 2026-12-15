import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  BookOpen,
  BrainCircuit,
  Sliders,
  CheckCircle2,
  AlertCircle,
  Layers,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import { useFlashcardStore } from '../stores/useFlashcardStore';
import { generateFlashcardDeck } from '../services/aiService';
import { BodySystem, DifficultyLevel, QuestionType, VisualStyle } from '../types';

export const GeneratePage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { generatorConfig, setGeneratorConfig, addDeck, isGenerating, setIsGenerating } = useFlashcardStore();

  const [topic, setTopic] = useState(searchParams.get('topic') || generatorConfig.topic);
  const [bodySystem, setBodySystem] = useState<BodySystem>(
    (searchParams.get('system') as BodySystem) || generatorConfig.bodySystem
  );
  const [anatomicalRegion, setAnatomicalRegion] = useState(generatorConfig.anatomicalRegion);
  const [cardCount, setCardCount] = useState<number>(generatorConfig.cardCount || 10);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>(generatorConfig.difficulty);
  const [targetAudience, setTargetAudience] = useState(generatorConfig.targetAudience);
  const [questionFormat, setQuestionFormat] = useState<QuestionType>(generatorConfig.questionFormat);
  const [generateIllustrations, setGenerateIllustrations] = useState(generatorConfig.generateIllustrations);
  const [includeClinicalRelevance, setIncludeClinicalRelevance] = useState(generatorConfig.includeClinicalRelevance);
  const [includeMnemonics, setIncludeMnemonics] = useState(generatorConfig.includeMnemonics);
  const [includeReferences, setIncludeReferences] = useState(generatorConfig.includeReferences);
  const [visualStyle, setVisualStyle] = useState<VisualStyle>(generatorConfig.visualStyle);

  const bodySystemsList: BodySystem[] = [
    'Cardiovascular',
    'Muscular',
    'Nervous',
    'Skeletal',
    'Respiratory',
    'Digestive',
    'Endocrine',
    'Urinary',
    'Reproductive',
    'Lymphatic',
    'Integumentary',
    'General & Regional',
  ];

  const questionTypes: QuestionType[] = [
    'Anatomical Identification',
    'Structure & Function',
    'Anatomical Location',
    'Muscle Origin & Insertion',
    'Innervation & Blood Supply',
    'Clinical Anatomy',
    'Physiology',
    'Histology & Embryology',
    'Multiple Choice',
  ];

  const visualStyles: VisualStyle[] = [
    'Realistic 3D Medical',
    'Textbook Illustration',
    'Clean Anatomical Diagram',
    'Dark Background Highlight',
    'Isolated Structure',
    'Cross Section',
    'Radiology Inspired',
    'Infographic',
  ];

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setIsGenerating(true);
    const updatedConfig = {
      topic,
      bodySystem,
      anatomicalRegion,
      cardCount,
      difficulty,
      targetAudience,
      questionFormat,
      language: 'English',
      generateIllustrations,
      includeClinicalRelevance,
      includeMnemonics,
      includeReferences,
      visualStyle,
    };

    setGeneratorConfig(updatedConfig);

    try {
      const newDeck = await generateFlashcardDeck(updatedConfig);
      addDeck(newDeck);
      setIsGenerating(false);
      navigate(`/study?deckId=${newDeck.id}`);
    } catch (err) {
      console.error('Failed to generate deck:', err);
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center space-x-2 bg-turquoise-500/10 border border-turquoise-500/30 text-turquoise-300 px-3 py-1 rounded-full text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>AI Generator Studio</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white">AI Anatomy Flashcard Generator</h1>
        <p className="text-sm text-slate-300">
          Enter any human anatomy or physiology topic to automatically create original, structured flashcards.
        </p>
      </div>

      {/* Generator Form */}
      <form onSubmit={handleGenerate} className="bg-navy-800/80 border border-navy-700/80 rounded-3xl p-6 sm:p-8 space-y-8 shadow-2xl">
        {/* Main Topic Input */}
        <div className="space-y-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-turquoise-400">
            Anatomy Topic <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            required
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. Brachial plexus, Coronary artery circulation, Cranial nerve pathways..."
            className="w-full bg-navy-900 border border-navy-600 focus:border-turquoise-400 rounded-xl px-4 py-3 text-white placeholder-slate-400 text-sm focus:outline-none transition"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Body System */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">Body System</label>
            <select
              value={bodySystem}
              onChange={(e) => setBodySystem(e.target.value as BodySystem)}
              className="w-full bg-navy-900 border border-navy-600 focus:border-turquoise-400 rounded-xl px-4 py-3 text-white text-sm focus:outline-none transition"
            >
              {bodySystemsList.map((sys) => (
                <option key={sys} value={sys}>
                  {sys} System
                </option>
              ))}
            </select>
          </div>

          {/* Anatomical Region */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">Anatomical Region</label>
            <input
              type="text"
              value={anatomicalRegion}
              onChange={(e) => setAnatomicalRegion(e.target.value)}
              placeholder="e.g. Thorax, Head & Neck, Upper Limb, Pelvis..."
              className="w-full bg-navy-900 border border-navy-600 focus:border-turquoise-400 rounded-xl px-4 py-3 text-white text-sm focus:outline-none transition"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* Number of Flashcards */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">Number of Cards</label>
            <select
              value={cardCount}
              onChange={(e) => setCardCount(Number(e.target.value))}
              className="w-full bg-navy-900 border border-navy-600 focus:border-turquoise-400 rounded-xl px-4 py-3 text-white text-sm focus:outline-none transition"
            >
              {[5, 10, 20, 30, 50, 100].map((num) => (
                <option key={num} value={num}>
                  {num} Flashcards
                </option>
              ))}
            </select>
          </div>

          {/* Difficulty */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">Difficulty Level</label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
              className="w-full bg-navy-900 border border-navy-600 focus:border-turquoise-400 rounded-xl px-4 py-3 text-white text-sm focus:outline-none transition"
            >
              {['Beginner', 'Intermediate', 'Advanced', 'Medical Professional'].map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>

          {/* Question Format */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">Question Format</label>
            <select
              value={questionFormat}
              onChange={(e) => setQuestionFormat(e.target.value as QuestionType)}
              className="w-full bg-navy-900 border border-navy-600 focus:border-turquoise-400 rounded-xl px-4 py-3 text-white text-sm focus:outline-none transition"
            >
              {questionTypes.map((q) => (
                <option key={q} value={q}>
                  {q}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Visual Style Selection */}
        <div className="space-y-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">Visual Illustration Style</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {visualStyles.map((style) => (
              <button
                type="button"
                key={style}
                onClick={() => setVisualStyle(style)}
                className={`px-3 py-2.5 rounded-xl border text-xs font-semibold text-center transition ${
                  visualStyle === style
                    ? 'bg-turquoise-500/20 border-turquoise-400 text-turquoise-300 shadow-glow-turquoise'
                    : 'bg-navy-900 border-navy-700 text-slate-300 hover:border-slate-500'
                }`}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        {/* Toggles / Options */}
        <div className="pt-4 border-t border-navy-700/80 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={generateIllustrations}
              onChange={(e) => setGenerateIllustrations(e.target.checked)}
              className="w-4 h-4 rounded text-turquoise-500 bg-navy-900 border-navy-600 focus:ring-turquoise-400"
            />
            <span className="text-xs font-medium text-slate-200">Include Medical Illustrations</span>
          </label>

          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={includeClinicalRelevance}
              onChange={(e) => setIncludeClinicalRelevance(e.target.checked)}
              className="w-4 h-4 rounded text-turquoise-500 bg-navy-900 border-navy-600 focus:ring-turquoise-400"
            />
            <span className="text-xs font-medium text-slate-200">Include Clinical Relevance & Pathology</span>
          </label>

          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={includeMnemonics}
              onChange={(e) => setIncludeMnemonics(e.target.checked)}
              className="w-4 h-4 rounded text-turquoise-500 bg-navy-900 border-navy-600 focus:ring-turquoise-400"
            />
            <span className="text-xs font-medium text-slate-200">Include Mnemonics & Memory Aids</span>
          </label>

          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={includeReferences}
              onChange={(e) => setIncludeReferences(e.target.checked)}
              className="w-4 h-4 rounded text-turquoise-500 bg-navy-900 border-navy-600 focus:ring-turquoise-400"
            />
            <span className="text-xs font-medium text-slate-200">Include Textbook References</span>
          </label>
        </div>

        {/* Action Button */}
        <button
          type="submit"
          disabled={isGenerating}
          className="w-full bg-gradient-to-r from-turquoise-500 to-electric-500 hover:from-turquoise-400 hover:to-electric-400 disabled:opacity-50 text-navy-900 font-extrabold text-base py-4 rounded-2xl shadow-glow-turquoise transition flex items-center justify-center space-x-3"
        >
          {isGenerating ? (
            <>
              <RotateCcw className="w-5 h-5 animate-spin" />
              <span>Generating Medical Anatomy Flashcards...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              <span>Generate Anatomy Flashcard Deck</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};

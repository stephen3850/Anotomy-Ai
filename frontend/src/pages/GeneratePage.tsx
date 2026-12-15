import React, { useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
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
  Check,
  Palette,
  Clock,
  Download,
  Eye,
  Image as ImageIcon,
  RefreshCw,
} from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { useFlashcardStore } from '../stores/useFlashcardStore';
import { generateFlashcardDeck } from '../services/aiService';
import { BodySystem, DifficultyLevel, QuestionType, VisualStyle, Deck } from '../types';

export const GeneratePage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { generatorConfig, setGeneratorConfig, addDeck } = useFlashcardStore();

  const [topic, setTopic] = useState<string>(searchParams.get('topic') || '');
  const [bodySystem, setBodySystem] = useState<string>(
    searchParams.get('system') || 'Auto-detect System'
  );
  const [anatomicalRegion, setAnatomicalRegion] = useState('');
  const [cardCount, setCardCount] = useState<number>(5);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('Intermediate');
  const [targetAudience, setTargetAudience] = useState('Medical & Nursing Students');
  const [questionFormat, setQuestionFormat] = useState<QuestionType>('Anatomical Identification');
  const [generateIllustrations, setGenerateIllustrations] = useState(true);
  const [includeClinicalRelevance, setIncludeClinicalRelevance] = useState(true);
  const [includeMnemonics, setIncludeMnemonics] = useState(true);
  const [includeReferences, setIncludeReferences] = useState(true);
  const [visualStyle, setVisualStyle] = useState<VisualStyle>('Realistic 3D Medical');

  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStage, setGenerationStage] = useState<string>('');
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [generatedResultDeck, setGeneratedResultDeck] = useState<Deck | null>(null);
  const [failedImageCards, setFailedImageCards] = useState<Record<string, boolean>>({});

  const popularTopics = [
    'Brachial Plexus',
    'Cranial Nerves (CN I-XII)',
    'Rotator Cuff Muscles',
    'Coronary Arteries',
    'Lumbar Vertebrae',
    'Nephron Anatomy',
    'Femoral Triangle',
    'Circle of Willis',
  ];

  const bodySystemsList = [
    'Auto-detect System',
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

  const visualStyleCards: { style: VisualStyle; desc: string; icon: string }[] = [
    { style: 'Realistic 3D Medical', desc: 'High-detail 3D anatomical render', icon: '🩺' },
    { style: 'Textbook Illustration', desc: 'Classic medical atlas style', icon: '📖' },
    { style: 'Clean Anatomical Diagram', desc: 'Simplified high-contrast diagram', icon: '✏️' },
    { style: 'Dark Background Highlight', desc: 'High-contrast structure isolation', icon: '💡' },
    { style: 'Isolated Structure', desc: 'Single organ/muscle isolate', icon: '🔍' },
    { style: 'Cross Section', desc: 'Transverse or sagittal slice', icon: '✂️' },
    { style: 'Radiology Inspired', desc: 'CT / X-Ray clinical appearance', icon: '🩻' },
    { style: 'Infographic', desc: 'Educational overview graphic', icon: '📊' },
  ];

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) {
      setGenerationError('Please enter an anatomy topic before generating.');
      return;
    }

    setIsGenerating(true);
    setGenerationError(null);
    setGeneratedResultDeck(null);
    setFailedImageCards({});

    setGenerationStage('Stage 1/5: Analyzing anatomy topic...');

    const actualSystem: BodySystem =
      bodySystem === 'Auto-detect System' ? 'General & Regional' : (bodySystem as BodySystem);

    const updatedConfig = {
      topic: topic.trim(),
      bodySystem: actualSystem,
      anatomicalRegion: anatomicalRegion.trim() || 'General Region',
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
      setGenerationStage('Stage 2/5: Identifying relevant anatomical structures...');
      await new Promise((resolve) => setTimeout(resolve, 300));

      setGenerationStage('Stage 3/5: Generating unique questions & answers...');
      await new Promise((resolve) => setTimeout(resolve, 300));

      setGenerationStage('Stage 4/5: Validating anatomical visual illustrations...');
      const newDeck = await generateFlashcardDeck(updatedConfig);

      setGenerationStage('Stage 5/5: Assembling visual flashcards & saving...');
      addDeck(newDeck);
      setGeneratedResultDeck(newDeck);
      setIsGenerating(false);
    } catch (err: any) {
      console.error('Failed to generate deck:', err);
      setGenerationError(err.message || 'API connection failed. Please check network or API configuration.');
      setIsGenerating(false);
    }
  };

  const readyDiagramsCount = generatedResultDeck?.cards.filter((c) => c.imageUrl && !failedImageCards[c.id]).length || 0;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <SEO
        title="Create Anatomy Flashcards"
        description="Turn any human anatomy or physiology topic into personalized, illustrated study cards with medical accuracy."
      />

      {/* Page Header */}
      <div className="space-y-3 text-left">
        <div className="inline-flex items-center space-x-2 bg-teal-50 border border-teal-200 text-teal-700 px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-teal-600" />
          <span>AI Anatomy Flashcard Studio</span>
        </div>
        <h1 className="text-4xl font-extrabold text-textPrimary tracking-tight">Create Anatomy Flashcards</h1>
        <p className="text-sm text-textSecondary leading-relaxed max-w-2xl">
          Turn any human anatomy or physiology topic into personalized, illustrated study cards with origins, insertions, innervations, and clinical notes.
        </p>
      </div>

      {/* Main Generator Form Card */}
      <form onSubmit={handleGenerate} className="bg-white border border-borderLight rounded-3xl p-6 sm:p-10 space-y-8 shadow-card-soft">
        {/* SECTION 1: CHOOSE ANATOMY TOPIC */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2 text-textPrimary font-bold text-base border-b border-borderLight pb-2">
            <span className="w-7 h-7 rounded-full bg-teal-600 text-white font-extrabold text-xs flex items-center justify-center">1</span>
            <h2>Choose Your Anatomy Topic</h2>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-textPrimary">
              Anatomy Topic <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              required
              value={topic}
              onChange={(e) => {
                setTopic(e.target.value);
                if (generationError) setGenerationError(null);
              }}
              placeholder="e.g. Brachial plexus, Coronary arteries, Cranial nerves, Rotator cuff..."
              className="w-full bg-pageBg border border-borderLight focus:border-teal-600 rounded-xl px-4 py-3.5 text-textPrimary placeholder-textSecondary text-sm focus:outline-none transition shadow-inner"
            />
          </div>

          {/* Popular Topic Suggestions */}
          <div className="space-y-2 pt-1">
            <span className="text-xs font-semibold text-textSecondary">Popular Anatomy Topics:</span>
            <div className="flex flex-wrap gap-2">
              {popularTopics.map((top) => (
                <button
                  type="button"
                  key={top}
                  onClick={() => setTopic(top)}
                  className={`text-xs px-3 py-1.5 rounded-full border transition font-medium ${
                    topic === top
                      ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                      : 'bg-pageBg border-borderLight text-textSecondary hover:border-teal-600/50 hover:text-teal-700'
                  }`}
                >
                  {top}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            {/* Body System */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-textPrimary">Body System</label>
              <select
                value={bodySystem}
                onChange={(e) => setBodySystem(e.target.value)}
                className="w-full bg-pageBg border border-borderLight focus:border-teal-600 rounded-xl px-4 py-3 text-textPrimary text-xs focus:outline-none"
              >
                {bodySystemsList.map((sys) => (
                  <option key={sys} value={sys}>
                    {sys}
                  </option>
                ))}
              </select>
            </div>

            {/* Anatomical Region */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-textPrimary">Anatomical Region (Optional)</label>
              <input
                type="text"
                value={anatomicalRegion}
                onChange={(e) => setAnatomicalRegion(e.target.value)}
                placeholder="e.g. Thorax, Head & Neck, Upper Limb, Pelvis..."
                className="w-full bg-pageBg border border-borderLight focus:border-teal-600 rounded-xl px-4 py-3 text-textPrimary text-xs focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* SECTION 2: CUSTOMIZE FLASHCARDS */}
        <div className="space-y-4 pt-4 border-t border-borderLight">
          <div className="flex items-center space-x-2 text-textPrimary font-bold text-base border-b border-borderLight pb-2">
            <span className="w-7 h-7 rounded-full bg-teal-600 text-white font-extrabold text-xs flex items-center justify-center">2</span>
            <h2>Customize Your Flashcards</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {/* Card Count */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-textPrimary">Number of Cards</label>
              <select
                value={cardCount}
                onChange={(e) => setCardCount(Number(e.target.value))}
                className="w-full bg-pageBg border border-borderLight focus:border-teal-600 rounded-xl px-4 py-3 text-textPrimary text-xs focus:outline-none"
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
              <label className="block text-xs font-bold uppercase tracking-wider text-textPrimary">Difficulty Level</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
                className="w-full bg-pageBg border border-borderLight focus:border-teal-600 rounded-xl px-4 py-3 text-textPrimary text-xs focus:outline-none"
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
              <label className="block text-xs font-bold uppercase tracking-wider text-textPrimary">Question Format</label>
              <select
                value={questionFormat}
                onChange={(e) => setQuestionFormat(e.target.value as QuestionType)}
                className="w-full bg-pageBg border border-borderLight focus:border-teal-600 rounded-xl px-4 py-3 text-textPrimary text-xs focus:outline-none"
              >
                {questionTypes.map((q) => (
                  <option key={q} value={q}>
                    {q}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* SECTION 3: VISUAL ILLUSTRATION SETTINGS */}
        <div className="space-y-4 pt-4 border-t border-borderLight">
          <div className="flex items-center space-x-2 text-textPrimary font-bold text-base border-b border-borderLight pb-2">
            <span className="w-7 h-7 rounded-full bg-teal-600 text-white font-extrabold text-xs flex items-center justify-center">3</span>
            <h2>Visual Illustration Style</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {visualStyleCards.map((item) => {
              const isSelected = visualStyle === item.style;
              return (
                <button
                  type="button"
                  key={item.style}
                  onClick={() => setVisualStyle(item.style)}
                  className={`p-3.5 rounded-2xl border text-left transition relative flex flex-col justify-between space-y-2 ${
                    isSelected
                      ? 'bg-teal-50 border-teal-600 text-teal-900 shadow-sm'
                      : 'bg-pageBg border-borderLight text-textSecondary hover:border-teal-600/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xl">{item.icon}</span>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-teal-600" />}
                  </div>

                  <div>
                    <h3 className="text-xs font-bold text-textPrimary">{item.style}</h3>
                    <p className="text-[10px] text-textSecondary leading-tight mt-0.5">{item.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ADDITIONAL OPTIONS */}
        <div className="pt-4 border-t border-borderLight space-y-3">
          <span className="block text-xs font-bold uppercase tracking-wider text-textPrimary">Educational Options & Enhancements</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex items-start space-x-3 p-3 bg-pageBg rounded-xl border border-borderLight cursor-pointer hover:border-teal-600/40">
              <input
                type="checkbox"
                checked={generateIllustrations}
                onChange={(e) => setGenerateIllustrations(e.target.checked)}
                className="w-4 h-4 mt-0.5 rounded text-teal-600 focus:ring-teal-500"
              />
              <div>
                <span className="text-xs font-bold text-textPrimary block">Medical Illustrations</span>
                <span className="text-[11px] text-textSecondary leading-tight block">Generates relevant anatomical visual diagrams for cards.</span>
              </div>
            </label>

            <label className="flex items-start space-x-3 p-3 bg-pageBg rounded-xl border border-borderLight cursor-pointer hover:border-teal-600/40">
              <input
                type="checkbox"
                checked={includeClinicalRelevance}
                onChange={(e) => setIncludeClinicalRelevance(e.target.checked)}
                className="w-4 h-4 mt-0.5 rounded text-teal-600 focus:ring-teal-500"
              />
              <div>
                <span className="text-xs font-bold text-textPrimary block">Clinical Relevance & Pathology</span>
                <span className="text-[11px] text-textSecondary leading-tight block">Adds clinical pathology notes, lesions, and exam signs.</span>
              </div>
            </label>

            <label className="flex items-start space-x-3 p-3 bg-pageBg rounded-xl border border-borderLight cursor-pointer hover:border-teal-600/40">
              <input
                type="checkbox"
                checked={includeMnemonics}
                onChange={(e) => setIncludeMnemonics(e.target.checked)}
                className="w-4 h-4 mt-0.5 rounded text-teal-600 focus:ring-teal-500"
              />
              <div>
                <span className="text-xs font-bold text-textPrimary block">Mnemonics & Memory Aids</span>
                <span className="text-[11px] text-textSecondary leading-tight block">Includes high-yield acronym memory mnemonics.</span>
              </div>
            </label>

            <label className="flex items-start space-x-3 p-3 bg-pageBg rounded-xl border border-borderLight cursor-pointer hover:border-teal-600/40">
              <input
                type="checkbox"
                checked={includeReferences}
                onChange={(e) => setIncludeReferences(e.target.checked)}
                className="w-4 h-4 mt-0.5 rounded text-teal-600 focus:ring-teal-500"
              />
              <div>
                <span className="text-xs font-bold text-textPrimary block">Textbook References</span>
                <span className="text-[11px] text-textSecondary leading-tight block">Credits OpenStax Anatomy and Gray's Anatomy references.</span>
              </div>
            </label>
          </div>
        </div>

        {/* ERROR DISPLAY */}
        {generationError && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-xs flex items-center space-x-2">
            <AlertCircle className="w-5 h-5 shrink-0 text-red-600" />
            <span>{generationError}</span>
          </div>
        )}

        {/* PROMINENT ACTION BUTTON */}
        <button
          type="submit"
          disabled={isGenerating || !topic.trim()}
          className="w-full bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-extrabold text-base py-4 rounded-xl shadow-md transition flex items-center justify-center space-x-2 flex-col space-y-1"
        >
          {isGenerating ? (
            <div className="flex flex-col items-center space-y-1 py-1">
              <div className="flex items-center space-x-2">
                <RotateCcw className="w-5 h-5 animate-spin" />
                <span className="font-extrabold text-base">Generating Medical Flashcards...</span>
              </div>
              <span className="text-xs text-teal-100 font-medium">{generationStage}</span>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-white" />
              <span>Generate Anatomy Flashcards</span>
            </div>
          )}
        </button>
      </form>

      {/* GENERATED RESULTS DISPLAY WITH VISUAL ILLUSTRATION PREVIEWS */}
      {generatedResultDeck && (
        <div className="bg-white border border-borderLight rounded-3xl p-8 space-y-6 shadow-card-soft">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-borderLight pb-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-teal-700">Generation Complete</span>
              <h2 className="text-2xl font-extrabold text-textPrimary">{generatedResultDeck.title}</h2>
              <p className="text-xs text-textSecondary">
                {generatedResultDeck.cardCount} Flashcards Requested & Generated • {readyDiagramsCount}/{generatedResultDeck.cardCount} Visual Diagrams Ready • {generatedResultDeck.bodySystem} System
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link
                to={`/study?deckId=${generatedResultDeck.id}`}
                className="bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md transition flex items-center space-x-1"
              >
                <BookOpen className="w-4 h-4" />
                <span>Start Studying ({generatedResultDeck.cards.length} Cards)</span>
              </Link>
              <Link
                to={`/studio?cardId=${generatedResultDeck.cards[0]?.id}`}
                className="bg-pageBg hover:bg-mutedBg text-textPrimary font-bold text-xs px-4 py-2.5 rounded-xl border border-borderLight transition flex items-center space-x-1"
              >
                <Palette className="w-4 h-4 text-teal-600" />
                <span>Open in Studio</span>
              </Link>
            </div>
          </div>

          {/* Cards Visual Preview Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {generatedResultDeck.cards.map((card, idx) => (
              <div key={card.id} className="bg-pageBg border border-borderLight p-5 rounded-2xl space-y-3 text-xs shadow-sm hover:border-teal-400 transition flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-textSecondary border-b border-borderLight pb-2">
                    <span className="font-bold text-teal-700">Card #{idx + 1} of {generatedResultDeck.cards.length}</span>
                    <span className="bg-teal-50 border border-teal-200 text-teal-700 text-[10px] font-extrabold px-2 py-0.5 rounded">{card.difficulty}</span>
                  </div>

                  {/* Large Anatomical Image or Honest Unavailable State */}
                  {card.imageUrl && !failedImageCards[card.id] ? (
                    <div className="w-full h-48 rounded-xl overflow-hidden border border-borderLight bg-white p-3 flex items-center justify-center relative group">
                      <img
                        src={card.imageUrl}
                        alt={card.imageAltText || card.title}
                        onError={() => {
                          setFailedImageCards((prev) => ({ ...prev, [card.id]: true }));
                        }}
                        className="max-h-full max-w-full object-contain group-hover:scale-105 transition duration-300"
                      />
                      <div className="absolute top-2 left-2 bg-white/95 backdrop-blur-md text-teal-800 text-[10px] font-extrabold px-2 py-0.5 rounded border border-teal-200 flex items-center space-x-1 shadow-xs">
                        <ImageIcon className="w-3 h-3 text-teal-600" />
                        <span>{card.title}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-36 rounded-xl border border-dashed border-amber-300 bg-amber-50/50 p-4 flex flex-col items-center justify-center space-y-2 text-center text-amber-900">
                      <ImageIcon className="w-6 h-6 text-amber-600" />
                      <div>
                        <span className="text-xs font-bold block">Illustration Unavailable</span>
                        <span className="text-[10px] text-amber-700 block">No verified atlas diagram for {card.title}</span>
                      </div>
                      <button
                        onClick={() => {
                          setFailedImageCards((prev) => ({ ...prev, [card.id]: false }));
                          alert(`Retrying image retrieval for ${card.title}...`);
                        }}
                        className="text-[10px] bg-white border border-amber-300 hover:bg-amber-100 text-amber-900 font-bold px-3 py-1 rounded-lg transition flex items-center space-x-1 shadow-2xs"
                      >
                        <RefreshCw className="w-3 h-3" />
                        <span>Retry Illustration</span>
                      </button>
                    </div>
                  )}

                  <div>
                    <h3 className="font-extrabold text-textPrimary text-sm">{card.question}</h3>
                    <p className="text-textSecondary mt-1 leading-relaxed line-clamp-2"><strong>A:</strong> {card.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

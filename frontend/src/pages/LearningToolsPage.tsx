import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Box,
  BrainCircuit,
  Palette,
  HelpCircle,
  Layers,
  FileText,
  Clock,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { SEO } from '../components/common/SEO';

export const LearningToolsPage: React.FC = () => {
  const navigate = useNavigate();

  const tools = [
    {
      id: 'ai-generator',
      name: 'AI Flashcard Generator',
      path: '/generate',
      icon: Sparkles,
      tagline: 'Custom Deck Creation from Any Topic',
      description: 'Enter any human anatomy or physiology topic (such as Brachial Plexus, Coronary Circulation, or Cranial Nerves). Our AI engine generates structured flashcards with origins, insertions, innervations, clinical relevance, and mnemonics.',
      benefits: [
        'Supports 1, 5, 10, 20, 50, or 100 flashcards per batch',
        'References OpenStax Anatomy and Gray\'s Anatomy standards',
        'Includes clinical significance and memory mnemonic aids',
      ],
      howItWorks: 'Enter your custom topic -> Select body system & difficulty -> Receive AI-generated cards.',
    },
    {
      id: '3d-explorer',
      name: 'Interactive 3D Anatomy Explorer',
      path: '/3d-explorer',
      icon: Box,
      tagline: '360° Anatomical Visualization',
      description: 'Rotate, zoom, and isolate anatomical organ and muscle layers using an interactive Three.js 3D viewport. Capture high-resolution screenshots and turn 3D structures into study flashcard decks with one click.',
      benefits: [
        '360° Orbit controls with solid, wireframe, and transparent modes',
        'Layer isolation (Muscles, Bones, Organs, Nerves)',
        '1-Click 3D model screenshot to flashcard deck creation',
      ],
      howItWorks: 'Select 3D model -> Rotate & toggle layer transparency -> Capture structure to deck.',
    },
    {
      id: 'quiz-engine',
      name: 'Anatomy Quiz Generator',
      path: '/quiz',
      icon: BrainCircuit,
      tagline: 'Examination Practice with Instant Feedback',
      description: 'Practice multiple-choice and structure identification quizzes. Get immediate answer explanations, score breakdowns, and generate custom flashcard decks from incorrectly answered questions.',
      benefits: [
        'Instant answer feedback with detailed anatomical explanations',
        'Score breakdowns and weak topic tracking',
        'Automatically creates flashcards from missed questions',
      ],
      howItWorks: 'Start quiz -> Answer questions -> Review score & convert missed questions into cards.',
    },
    {
      id: 'flashcard-studio',
      name: 'Visual Flashcard Studio',
      path: '/studio',
      icon: Palette,
      tagline: 'Custom Card Customizer & PDF Exporter',
      description: 'Customize card layouts, colors, typography, watermark, and SVG anatomical pointers across 12 preset templates. Export flashcards to printable A4 PDF sheets, high-res PNGs, Anki CSV, or Quizlet TSV.',
      benefits: [
        '12 premium medical card templates (Dark Anatomy, Medical Textbook, Clinical, etc.)',
        'Export to printable PDF, PNG images, Anki CSV, and Quizlet TSV',
        'Front and back card side customization with live canvas preview',
      ],
      howItWorks: 'Select card -> Choose template & edit text -> Export as PNG, PDF, or Anki CSV.',
    },
    {
      id: 'ai-tutor',
      name: 'AI Anatomy Tutor',
      path: '/ai-tutor',
      icon: HelpCircle,
      tagline: '24/7 Conversational Study Assistant',
      description: 'Ask complex anatomical questions, clarify physiological mechanisms, discuss nerve pathways, and create personalized study plans through a conversational AI assistant.',
      benefits: [
        'Instant medical terminology and pathway explanations',
        'Provides textbook reference citations where available',
        'Generates flashcards directly from tutor conversations',
      ],
      howItWorks: 'Type your anatomy question -> Receive structured explanation -> Save key points as cards.',
    },
    {
      id: 'bulk-generator',
      name: 'Bulk Flashcard Generator',
      path: '/bulk-generate',
      icon: Layers,
      tagline: 'Multi-Topic Batch Deck Creation',
      description: 'Input multiple anatomy topics at once to generate complete study collections in batch jobs. Features LocalStorage job status persistence, progress tracking, and retry logs.',
      benefits: [
        'Generate multiple topics in one automated job',
        'Progress restoration after page refresh',
        'Retry mechanism for failed items',
      ],
      howItWorks: 'Paste list of topics -> Set cards per topic -> Run batch job and download decks.',
    },
    {
      id: 'notes-upload',
      name: 'Lecture Notes & PDF Extractor',
      path: '/notes-upload',
      icon: FileText,
      tagline: 'Turn Lecture Transcripts into Study Decks',
      description: 'Paste your lecture notes, textbook passages, or syllabus transcripts. Our AI extracts key anatomical definitions and constructs tailored study flashcards.',
      benefits: [
        'Converts unstructured lecture notes into flashcards',
        'Extracts key definitions and anatomical relationships',
        'Saves custom decks directly to your saved library',
      ],
      howItWorks: 'Paste study notes -> Click Extract -> Receive custom study deck.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <SEO
        title="Learning Tools Suite — AI Generator, 3D Explorer & Quizzes"
        description="Explore Anatomy Lab AI's complete learning suite including AI flashcard generation, 3D anatomical model viewports, practice quizzes, AI tutor, and multi-format exporters."
      />

      {/* Header */}
      <div className="max-w-3xl mx-auto text-center space-y-4">
        <div className="inline-flex items-center space-x-2 bg-teal-50 border border-teal-200 text-teal-700 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider">
          <Sparkles className="w-4 h-4 text-teal-600" />
          <span>Interactive Study Platform</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-textPrimary tracking-tight">
          Anatomy Learning Tools
        </h1>
        <p className="text-base text-textSecondary leading-relaxed">
          Comprehensive, AI-powered interactive study tools designed to help students, healthcare professionals, and educators understand, visualize, and remember human anatomy.
        </p>
      </div>

      {/* Tools Grid */}
      <div className="space-y-12">
        {tools.map((tool, idx) => {
          const Icon = tool.icon;
          return (
            <div
              key={tool.id}
              className={`bg-white border border-borderLight rounded-3xl p-8 sm:p-10 shadow-card-soft hover:shadow-card-hover transition grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold text-teal-700 uppercase tracking-widest block">
                      {tool.tagline}
                    </span>
                    <h2 className="text-2xl font-extrabold text-textPrimary">{tool.name}</h2>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-textSecondary leading-relaxed">{tool.description}</p>

                <div className="space-y-2 pt-2">
                  <span className="text-xs font-bold text-textPrimary uppercase tracking-wider">Key Benefits</span>
                  <ul className="space-y-1.5 text-xs text-textSecondary">
                    {tool.benefits.map((b, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 text-xs text-textSecondary bg-pageBg p-3 rounded-xl border border-borderLight">
                  <strong className="text-textPrimary">How It Works:</strong> {tool.howItWorks}
                </div>

                <div>
                  <Link
                    to={tool.path}
                    className="inline-flex items-center space-x-2 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs px-6 py-3 rounded-xl shadow-md transition"
                  >
                    <span>Launch {tool.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Tool Card Feature Preview Box */}
              <div className="lg:col-span-5 bg-gradient-to-br from-teal-50 to-pageBg border border-borderLight rounded-2xl p-6 text-center space-y-3">
                <div className="w-16 h-16 rounded-2xl bg-white border border-teal-200 text-teal-600 flex items-center justify-center mx-auto shadow-sm">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold text-textPrimary">{tool.name}</h3>
                <p className="text-xs text-textSecondary">{tool.tagline}</p>
                <button
                  onClick={() => navigate(tool.path)}
                  className="w-full py-2.5 bg-white hover:bg-teal-50 text-teal-700 font-bold text-xs rounded-xl border border-teal-200 transition"
                >
                  Open Tool
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

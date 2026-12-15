import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Box,
  BrainCircuit,
  Palette,
  HelpCircle,
  BookOpen,
  Layers,
  FileText,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { SEO } from '../components/common/SEO';

export const GetStartedPage: React.FC = () => {
  const tools = [
    {
      name: 'AI Flashcard Generator',
      path: '/generate',
      icon: Sparkles,
      tagline: 'Custom Deck Creation',
      desc: 'Turn any anatomy topic into illustrated study flashcards with origins, insertions, innervations, and mnemonics.',
      badge: 'Popular',
    },
    {
      name: 'Interactive 3D Anatomy',
      path: '/3d-explorer',
      icon: Box,
      tagline: '360° Model Exploration',
      desc: 'Rotate, zoom, and isolate organ, muscle, bone, and nerve layers in real-time 3D viewports.',
      badge: '3D',
    },
    {
      name: 'Anatomy Quizzes',
      path: '/quiz',
      icon: BrainCircuit,
      tagline: 'Practice Examinations',
      desc: 'Practice identification and physiological exam questions with instant feedback and missed question deck creation.',
      badge: 'Exam Prep',
    },
    {
      name: 'AI Anatomy Tutor',
      path: '/ai-tutor',
      icon: HelpCircle,
      tagline: '24/7 Study Assistant',
      desc: 'Discuss complex physiological processes, nerve pathways, and create custom study plans.',
      badge: 'Interactive',
    },
    {
      name: 'Anatomy Encyclopedia',
      path: '/encyclopedia',
      icon: BookOpen,
      tagline: 'Human Body Systems Atlas',
      desc: 'Browse all 11 body systems with detailed anatomical locations, innervations, blood supply, and clinical notes.',
      badge: 'Atlas',
    },
    {
      name: 'Flashcard Design Studio',
      path: '/studio',
      icon: Palette,
      tagline: 'Custom Card Studio & PDF Export',
      desc: 'Customize card templates, colors, typography, watermark, and export to printable PDF or Anki CSV.',
      badge: 'Studio',
    },
    {
      name: 'Bulk Flashcard Generator',
      path: '/bulk-generate',
      icon: Layers,
      tagline: 'Multi-Topic Batch Creation',
      desc: 'Input multiple anatomy topics at once to generate complete study collections in batch jobs.',
      badge: 'Batch',
    },
    {
      name: 'Lecture Notes to Flashcards',
      path: '/notes-upload',
      icon: FileText,
      tagline: 'Transcript & Notes Extractor',
      desc: 'Paste your lecture transcripts or syllabus text to automatically convert them into structured study decks.',
      badge: 'Notes AI',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <SEO
        title="Get Started — What would you like to learn today?"
        description="Choose a learning tool and start exploring the human body through interactive 3D models, AI-powered flashcards, and quizzes."
      />

      {/* Header */}
      <div className="max-w-3xl mx-auto text-center space-y-4">
        <div className="inline-flex items-center space-x-2 bg-teal-50 border border-teal-200 text-teal-700 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider shadow-sm">
          <Sparkles className="w-4 h-4 text-teal-600" />
          <span>Interactive Onboarding Hub</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-textPrimary tracking-tight">
          What would you like to learn today?
        </h1>
        <p className="text-base text-textSecondary leading-relaxed">
          Choose a learning tool and start exploring the human body.
        </p>
      </div>

      {/* Tools Visual Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <Link
              key={tool.name}
              to={tool.path}
              className="bg-white border border-borderLight rounded-3xl p-6 space-y-4 shadow-card-soft hover:shadow-card-hover transition group flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center group-hover:bg-teal-600 group-hover:text-white transition">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="bg-teal-50 border border-teal-200 text-teal-700 text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {tool.badge}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-teal-700 block">
                    {tool.tagline}
                  </span>
                  <h2 className="text-lg font-bold text-textPrimary group-hover:text-teal-700 transition">
                    {tool.name}
                  </h2>
                </div>

                <p className="text-xs text-textSecondary leading-relaxed line-clamp-3">
                  {tool.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-borderLight flex items-center justify-between text-xs font-bold text-teal-700 group-hover:underline">
                <span>Start Tool</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

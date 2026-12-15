import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Search, Sparkles } from 'lucide-react';
import { SEO } from '../components/common/SEO';

export const FaqPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqItems = [
    {
      q: 'How does the AI Anatomy Flashcard Generator work?',
      a: 'Enter any human anatomy or physiology topic (such as "Brachial plexus" or "Lumbar spinal nerves"). Our AI engine references standard medical curriculum specifications (OpenStax Anatomy and Gray\'s Anatomy) to generate structured flashcards with questions, answers, explanations, clinical relevance, and mnemonics.',
      category: 'AI Flashcards',
    },
    {
      q: 'Are anatomical facts, muscle attachments, and innervations medically accurate?',
      a: 'Yes. The system uses strict prompt validation referencing accredited medical textbooks. All generated cards display an AI review badge and can be edited in our Flashcard Studio before export.',
    },
    {
      q: 'How does the FSRS Spaced Repetition study mode work?',
      a: 'FSRS (Free Spaced Repetition Scheduler) calculates future review dates based on your personal recall performance (Again, Hard, Good, Easy ratings). It tracks memory stability and difficulty to optimize review intervals.',
    },
    {
      q: 'Can I export flashcard decks to Anki, Quizlet, or printable PDFs?',
      a: 'Yes! You can export entire flashcard collections as Anki-compatible CSV files (.csv), Quizlet TSVs (.tsv), high-resolution PNG images, and printable multi-card A4 PDF sheets.',
    },
    {
      q: 'How does the 3D Anatomy Explorer work?',
      a: 'Our 3D Anatomy Explorer uses Three.js viewports for 360-degree model rotation, zooming, organ isolation, and layer toggling (muscles, bones, organs, nerves). You can select any 3D structure and generate a study deck about it.',
    },
    {
      q: 'Can I generate flashcards from my lecture notes or PDF documents?',
      a: 'Yes! Use the Notes & PDF Upload module to paste lecture transcripts, textbook passages, or syllabus notes. The AI extracts key anatomical definitions and generates study flashcards.',
    },
    {
      q: 'Is there a free trial or free plan available?',
      a: 'Yes. The Free plan includes up to 10 daily AI deck generations, full interactive study mode, public community decks, and basic CSV export.',
    },
  ];

  const filteredFaqs = faqItems.filter(
    (f) =>
      f.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <SEO
        title="Frequently Asked Questions (FAQs)"
        description="Find answers to common questions regarding AI flashcard generation, 3D anatomy, spaced repetition, export options, and subscriptions."
      />

      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 bg-softTeal border border-brandTeal/30 text-brandTeal px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Knowledge Base</span>
        </div>
        <h1 className="text-4xl font-extrabold text-textPrimary tracking-tight">Frequently Asked Questions</h1>
        <p className="text-sm text-textSecondary">Everything you need to know about Anatomy Lab AI</p>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-xl mx-auto">
        <Search className="w-5 h-5 text-textSecondary absolute left-3.5 top-3.5" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search FAQs by keyword (e.g. FSRS, Anki, PDF export)..."
          className="w-full bg-white border border-borderLight focus:border-brandTeal rounded-xl pl-10 pr-4 py-3 text-xs text-textPrimary placeholder-textSecondary focus:outline-none shadow-card-soft"
        />
      </div>

      {/* Accordion List */}
      <div className="space-y-4">
        {filteredFaqs.map((faq, idx) => (
          <div
            key={idx}
            className="bg-white border border-borderLight rounded-2xl overflow-hidden shadow-card-soft transition"
          >
            <button
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              className="w-full flex items-center justify-between p-5 text-left font-bold text-textPrimary hover:text-brandTeal transition text-sm sm:text-base"
            >
              <span>{faq.q}</span>
              <ChevronDown className={`w-5 h-5 text-textSecondary transition-transform ${openIndex === idx ? 'rotate-180 text-brandTeal' : ''}`} />
            </button>
            {openIndex === idx && (
              <div className="px-5 pb-5 text-xs sm:text-sm text-textSecondary leading-relaxed border-t border-borderLight/60 pt-4">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

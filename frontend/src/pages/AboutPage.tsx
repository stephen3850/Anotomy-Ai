import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ShieldCheck, Sparkles, Box, UserCheck, Heart, Award, ArrowRight } from 'lucide-react';
import { SEO } from '../components/common/SEO';

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <SEO
        title="About Us — Making Human Anatomy Easier to Understand"
        description="Learn about Anatomy Lab AI's mission to transform human anatomy education through interactive 3D exploration, artificial intelligence, and spaced repetition."
      />

      {/* Header Hero */}
      <div className="max-w-3xl mx-auto text-center space-y-4">
        <div className="inline-flex items-center space-x-2 bg-softTeal border border-brandTeal/30 text-brandTeal px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider">
          <BookOpen className="w-4 h-4" />
          <span>Our Educational Philosophy</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-textPrimary tracking-tight leading-tight">
          Making Human Anatomy <br />
          <span className="text-brandTeal">Easier to Understand.</span>
        </h1>
        <p className="text-base text-textSecondary leading-relaxed">
          Anatomy Lab AI is an advanced medical education technology platform built to help students, healthcare professionals, and educators master complex anatomical structures effortlessly.
        </p>
      </div>

      {/* Mission & Vision Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white border border-borderLight rounded-3xl p-8 space-y-4 shadow-card-soft">
          <div className="w-12 h-12 rounded-2xl bg-softTeal text-brandTeal flex items-center justify-center font-bold text-xl">
            🎯
          </div>
          <h2 className="text-2xl font-bold text-textPrimary">Our Mission</h2>
          <p className="text-xs sm:text-sm text-textSecondary leading-relaxed">
            To make human anatomy education visually engaging, scientifically rigorous, and accessible worldwide by uniting artificial intelligence, 3D anatomical visualization, and proven cognitive study methods.
          </p>
        </div>

        <div className="bg-white border border-borderLight rounded-3xl p-8 space-y-4 shadow-card-soft">
          <div className="w-12 h-12 rounded-2xl bg-softTeal text-brandTeal flex items-center justify-center font-bold text-xl">
            🚀
          </div>
          <h2 className="text-2xl font-bold text-textPrimary">Our Educational Vision</h2>
          <p className="text-xs sm:text-sm text-textSecondary leading-relaxed">
            A future where every healthcare student can generate personalized visual study tools, explore 3D human structures, and achieve long-term memory retention without tedious manual flashcard creation.
          </p>
        </div>
      </div>

      {/* How AI & 3D Technology Supports Learning */}
      <section className="bg-white border border-borderLight rounded-3xl p-8 sm:p-12 space-y-8 shadow-card-soft">
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <h2 className="text-3xl font-extrabold text-textPrimary">How AI & 3D Technology Transforms Learning</h2>
          <p className="text-xs sm:text-sm text-textSecondary">Merging artificial intelligence with accredited medical textbook standards</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3 text-left">
            <div className="flex items-center space-x-2 text-brandTeal font-bold">
              <Sparkles className="w-5 h-5 text-brandTeal" />
              <h3 className="text-base font-bold text-textPrimary">Structured AI Generation</h3>
            </div>
            <p className="text-xs text-textSecondary leading-relaxed">
              Our AI engine parses complex topics into single learning objectives, complete with origins, insertions, nerve innervations, and clinical pathology notes.
            </p>
          </div>

          <div className="space-y-3 text-left">
            <div className="flex items-center space-x-2 text-brandTeal font-bold">
              <Box className="w-5 h-5 text-brandTeal" />
              <h3 className="text-base font-bold text-textPrimary">Interactive 3D Viewports</h3>
            </div>
            <p className="text-xs text-textSecondary leading-relaxed">
              Rotate, zoom, and isolate organs and muscle layers in real-time. Turn 3D models into custom flashcard study decks with one click.
            </p>
          </div>

          <div className="space-y-3 text-left">
            <div className="flex items-center space-x-2 text-brandTeal font-bold">
              <ShieldCheck className="w-5 h-5 text-brandTeal" />
              <h3 className="text-base font-bold text-textPrimary">Content Quality Standards</h3>
            </div>
            <p className="text-xs text-textSecondary leading-relaxed">
              All generated content undergoes strict prompt validation referencing standard medical curriculum specifications (OpenStax Anatomy and Gray\'s Anatomy).
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="bg-brandTeal bg-gradient-to-r from-brandTeal-700 via-brandTeal-500 to-brandTeal-700 text-white rounded-3xl p-10 text-center space-y-4 shadow-2xl border border-brandTeal-600">
        <h2 className="text-3xl font-extrabold text-white">Ready to Explore Human Anatomy?</h2>
        <p className="text-xs sm:text-sm text-brandTeal-100 max-w-lg mx-auto font-medium">
          Start generating personalized visual anatomy flashcards and 3D study tools today.
        </p>
        <Link to="/generate" className="inline-block bg-white text-brandTeal-700 font-extrabold text-sm px-8 py-3.5 rounded-xl shadow-xl hover:bg-softTeal transition transform hover:-translate-y-0.5">
          Start Learning Now
        </Link>
      </div>
    </div>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { BrainCircuit, Heart, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-borderLight text-textSecondary py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Brand Overview */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-teal-600 p-2 flex items-center justify-center shadow-md">
              <BrainCircuit className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-extrabold text-textPrimary tracking-tight">
              Anatomy Lab <span className="text-teal-600">AI</span>
            </span>
          </div>
          <p className="text-xs text-textSecondary leading-relaxed max-w-sm">
            Interactive human anatomy exploration, AI-powered flashcard generation, 3D anatomical structure visualization, and spaced repetition study tools designed for medical education.
          </p>
          <div className="flex items-center space-x-2 text-xs text-teal-700 font-semibold">
            <ShieldCheck className="w-4 h-4 text-teal-600" />
            <span>Medically Reviewed Educational Content</span>
          </div>
        </div>

        {/* Learning Tools */}
        <div className="space-y-3">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-textPrimary">Learning Tools</h4>
          <ul className="space-y-2 text-xs font-medium">
            <li><Link to="/learning-tools" className="hover:text-teal-600 transition">Learning Tools Overview</Link></li>
            <li><Link to="/generate" className="hover:text-teal-600 transition">AI Flashcard Generator</Link></li>
            <li><Link to="/3d-explorer" className="hover:text-teal-600 transition">3D Anatomy Explorer</Link></li>
            <li><Link to="/quiz" className="hover:text-teal-600 transition">Anatomy Quiz Generator</Link></li>
            <li><Link to="/studio" className="hover:text-teal-600 transition">Flashcard Studio & PDF</Link></li>
            <li><Link to="/ai-tutor" className="hover:text-teal-600 transition">AI Anatomy Tutor</Link></li>
            <li><Link to="/bulk-generate" className="hover:text-teal-600 transition">Bulk Generator</Link></li>
          </ul>
        </div>

        {/* Explore & Courses */}
        <div className="space-y-3">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-textPrimary">Explore & Learn</h4>
          <ul className="space-y-2 text-xs font-medium">
            <li><Link to="/encyclopedia" className="hover:text-teal-600 transition">Human Anatomy Atlas</Link></li>
            <li><Link to="/courses" className="hover:text-teal-600 transition">Anatomy Masterclasses</Link></li>
            <li><Link to="/resources" className="hover:text-teal-600 transition">Digital Resources</Link></li>
            <li><Link to="/blog" className="hover:text-teal-600 transition">Anatomy Blog & Articles</Link></li>
            <li><Link to="/daily-challenge" className="hover:text-teal-600 transition">Daily Challenge</Link></li>
            <li><Link to="/pricing" className="hover:text-teal-600 transition">Pricing & Pro Plans</Link></li>
          </ul>
        </div>

        {/* Company & Support */}
        <div className="space-y-3">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-textPrimary">Platform & Support</h4>
          <ul className="space-y-2 text-xs font-medium">
            <li><Link to="/about" className="hover:text-teal-600 transition">About Anatomy Lab AI</Link></li>
            <li><Link to="/contact" className="hover:text-teal-600 transition">Contact Us</Link></li>
            <li><Link to="/faqs" className="hover:text-teal-600 transition">Frequently Asked Questions</Link></li>
            <li><span className="text-textSecondary">Privacy Policy</span></li>
            <li><span className="text-textSecondary">Terms of Service</span></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-borderLight flex flex-col sm:flex-row items-center justify-between text-xs text-textSecondary">
        <p>© {new Date().getFullYear()} Anatomy Lab AI. Dedicated to Healthcare & Medical Education.</p>
        <p className="flex items-center space-x-1 mt-2 sm:mt-0">
          <span>Crafted with</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          <span>for Healthcare Students Worldwide</span>
        </p>
      </div>
    </footer>
  );
};

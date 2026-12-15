import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  BrainCircuit,
  Sparkles,
  ChevronDown,
  Menu,
  X,
  User,
  Box,
  Palette,
  Layers,
  HelpCircle,
  BookOpen,
  FileText,
} from 'lucide-react';
import { useAuthStore } from '../../stores/useAuthStore';

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toolsDropdownOpen, setToolsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setToolsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const learningTools = [
    { name: 'Learning Tools Suite', path: '/learning-tools', icon: BookOpen, desc: 'Central study tools dashboard' },
    { name: 'AI Flashcard Generator', path: '/generate', icon: Sparkles, desc: 'Create AI anatomy decks from any topic' },
    { name: '3D Anatomy Explorer', path: '/3d-explorer', icon: Box, desc: 'Interactive 360° structure viewer' },
    { name: 'Anatomy Quiz Generator', path: '/quiz', icon: BrainCircuit, desc: 'Practice exams with instant feedback' },
    { name: 'Flashcard Studio', path: '/studio', icon: Palette, desc: 'Custom visual card designer & PDF exporter' },
    { name: 'AI Anatomy Tutor', path: '/ai-tutor', icon: HelpCircle, desc: '24/7 conversational study assistant' },
    { name: 'Bulk Flashcard Generator', path: '/bulk-generate', icon: Layers, desc: 'Batch generation for multiple topics' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-borderLight shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 rounded-xl bg-teal-600 p-2 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            <BrainCircuit className="w-6 h-6 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold text-textPrimary tracking-tight">
              Anatomy Lab <span className="text-teal-600">AI</span>
            </span>
            <span className="text-[10px] font-semibold text-textSecondary uppercase tracking-widest -mt-1">
              Medical Education Platform
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-6 text-sm font-semibold text-textSecondary">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'text-teal-600 font-bold' : 'hover:text-teal-600 transition')}>
            Home
          </NavLink>

          <NavLink to="/encyclopedia" className={({ isActive }) => (isActive ? 'text-teal-600 font-bold' : 'hover:text-teal-600 transition')}>
            Explore Anatomy
          </NavLink>

          {/* Learning Tools Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setToolsDropdownOpen(!toolsDropdownOpen)}
              className="flex items-center space-x-1 hover:text-teal-600 transition py-2 focus:outline-none"
            >
              <span>Learning Tools</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${toolsDropdownOpen ? 'rotate-180 text-teal-600' : ''}`} />
            </button>

            {toolsDropdownOpen && (
              <div className="absolute left-0 mt-2 w-80 bg-white border border-borderLight rounded-2xl shadow-xl p-3 grid grid-cols-1 gap-1 z-50">
                {learningTools.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <Link
                      key={tool.path}
                      to={tool.path}
                      onClick={() => setToolsDropdownOpen(false)}
                      className="flex items-start space-x-3 p-2.5 rounded-xl hover:bg-teal-50 transition group"
                    >
                      <div className="p-2 rounded-lg bg-teal-50 text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-textPrimary group-hover:text-teal-600">{tool.name}</div>
                        <div className="text-[11px] text-textSecondary leading-tight">{tool.desc}</div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <NavLink to="/courses" className={({ isActive }) => (isActive ? 'text-teal-600 font-bold' : 'hover:text-teal-600 transition')}>
            Courses
          </NavLink>

          <NavLink to="/resources" className={({ isActive }) => (isActive ? 'text-teal-600 font-bold' : 'hover:text-teal-600 transition')}>
            Digital Resources
          </NavLink>

          <NavLink to="/blog" className={({ isActive }) => (isActive ? 'text-teal-600 font-bold' : 'hover:text-teal-600 transition')}>
            Blog
          </NavLink>

          <NavLink to="/about" className={({ isActive }) => (isActive ? 'text-teal-600 font-bold' : 'hover:text-teal-600 transition')}>
            About
          </NavLink>

          <NavLink to="/faqs" className={({ isActive }) => (isActive ? 'text-teal-600 font-bold' : 'hover:text-teal-600 transition')}>
            FAQs
          </NavLink>

          <NavLink to="/contact" className={({ isActive }) => (isActive ? 'text-teal-600 font-bold' : 'hover:text-teal-600 transition')}>
            Contact
          </NavLink>
        </nav>

        {/* Right Actions */}
        <div className="hidden sm:flex items-center space-x-4">
          <Link
            to="/login"
            className="text-sm font-bold text-textPrimary hover:text-teal-600 transition px-3 py-2"
          >
            Login
          </Link>
          <Link
            to="/get-started"
            className="bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm px-5 py-2.5 rounded-xl shadow-md transition flex items-center space-x-2"
          >
            <Sparkles className="w-4 h-4 text-white" />
            <span>Get Started</span>
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg text-textSecondary hover:text-textPrimary hover:bg-mutedBg"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-borderLight px-4 py-4 space-y-3">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-textPrimary py-2">Home</Link>
          <Link to="/encyclopedia" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-textPrimary py-2">Explore Anatomy</Link>
          <div className="space-y-2 pt-2 border-t border-borderLight">
            <span className="text-xs font-bold text-textSecondary uppercase tracking-wider">Learning Tools</span>
            {learningTools.map((t) => (
              <Link
                key={t.path}
                to={t.path}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-xs font-semibold text-teal-600 py-1 pl-3"
              >
                • {t.name}
              </Link>
            ))}
          </div>
          <Link to="/courses" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-textPrimary py-2">Courses</Link>
          <Link to="/resources" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-textPrimary py-2">Digital Resources</Link>
          <Link to="/blog" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-textPrimary py-2">Blog</Link>
          <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-textPrimary py-2">About</Link>
          <Link to="/faqs" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-textPrimary py-2">FAQs</Link>
          <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-textPrimary py-2">Contact</Link>

          <div className="pt-4 border-t border-borderLight flex flex-col space-y-2">
            <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="w-full text-center py-2.5 font-bold text-textPrimary border border-borderLight rounded-xl">Login</Link>
            <Link to="/get-started" onClick={() => setMobileMenuOpen(false)} className="w-full text-center py-2.5 font-bold text-white bg-teal-600 hover:bg-teal-700 rounded-xl shadow-md">Get Started</Link>
          </div>
        </div>
      )}
    </header>
  );
};

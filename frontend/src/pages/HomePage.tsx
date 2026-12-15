import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  BookOpen,
  ArrowRight,
  BrainCircuit,
  Box,
  Layers,
  Award,
  Clock,
  UserCheck,
  CheckCircle2,
  RotateCw,
  Search,
  ShieldCheck,
  Zap,
  Check,
} from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { BodySystem } from '../types';
import { INITIAL_BLOG_POSTS } from '../services/blogData';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [heroSearchTopic, setHeroSearchTopic] = useState('');
  const [isFlippedDemoCard, setIsFlippedDemoCard] = useState(false);

  const popularTopics = [
    'Brachial Plexus',
    'Cranial Nerves (CN I-XII)',
    'Rotator Cuff Muscles',
    'Coronary Circulation',
    'Nephron Anatomy',
    'Lumbar Vertebrae',
  ];

  const bodySystems: { name: string; icon: string; desc: string; image: string }[] = [
    { name: 'Skeletal', icon: '🦴', desc: 'Osteology, bone structures, articulations, and axial/appendicular skeleton.', image: 'https://upload.wikimedia.org/wikipedia/commons/3/3a/Supraspinatus_muscle_posterior.png' },
    { name: 'Muscular', icon: '💪', desc: 'Myology, muscle origin, insertion, action, and innervation pathways.', image: 'https://upload.wikimedia.org/wikipedia/commons/0/07/Infraspinatus_muscle_posterior.png' },
    { name: 'Nervous', icon: '🧠', desc: 'Neuroanatomy, brainstem, cranial nerves, spinal cords, and plexuses.', image: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Brain_human_normal_inferior_view_with_labels_en.svg' },
    { name: 'Cardiovascular', icon: '❤️', desc: 'Heart conduction, SA node, coronary arteries, and systemic circulation.', image: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Coronary_arteries.svg' },
    { name: 'Respiratory', icon: '🫁', desc: 'Tracheobronchial tree, alveolar gas exchange, and lung lobar anatomy.', image: 'https://upload.wikimedia.org/wikipedia/commons/2/21/Vagus_nerve.svg' },
    { name: 'Digestive', icon: '🧬', desc: 'Gastrointestinal tract, hepatic lobules, pancreas, and mesenteric vessels.', image: 'https://upload.wikimedia.org/wikipedia/commons/2/21/Vagus_nerve.svg' },
    { name: 'Endocrine', icon: '⚕️', desc: 'Pituitary gland, thyroid, adrenal cortex, and endocrine pathways.', image: 'https://upload.wikimedia.org/wikipedia/commons/2/21/Vagus_nerve.svg' },
    { name: 'Urinary', icon: '🧪', desc: 'Renal nephron, glomerular filtration, ureters, and bladder anatomy.', image: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Coronary_arteries.svg' },
    { name: 'Reproductive', icon: '🔬', desc: 'Male and female pelvic anatomy, reproductive organs, and embryology.', image: 'https://upload.wikimedia.org/wikipedia/commons/a/a2/Head_facial_nerve_branches.svg' },
    { name: 'Integumentary', icon: '🛡️', desc: 'Dermal layers, epidermis, mechanoreceptors, and cutaneous innervation.', image: 'https://upload.wikimedia.org/wikipedia/commons/a/a2/Head_facial_nerve_branches.svg' },
    { name: 'Lymphatic & Immune', icon: '🩸', desc: 'Lymph nodes, thoracic duct, spleen, and lymphatic drainage pathways.', image: 'https://upload.wikimedia.org/wikipedia/commons/2/21/Vagus_nerve.svg' },
  ];

  const learningToolsList = [
    { name: 'AI Flashcard Generator', path: '/generate', icon: Sparkles, desc: 'Generate complete anatomy decks from any topic in seconds with medical accuracy.' },
    { name: 'Interactive 3D Anatomy', path: '/3d-explorer', icon: Box, desc: 'Rotate, zoom, and isolate anatomical layers in interactive 360° Three.js viewports.' },
    { name: 'Anatomy Quiz Generator', path: '/quiz', icon: BrainCircuit, desc: 'Practice multiple-choice and identification exams with instant answer feedback.' },
    { name: 'AI Anatomy Tutor', path: '/ai-tutor', icon: UserCheck, desc: 'Conversational assistant for clarifying physiological mechanisms and nerve pathways.' },
    { name: 'Visual Flashcard Studio', path: '/studio', icon: Layers, desc: 'Design visual cards across 12 medical templates and export to PDF, PNG, or Anki.' },
    { name: 'Spaced Repetition (FSRS)', path: '/study', icon: Clock, desc: 'Master anatomy effortlessly with FSRS algorithms scheduling optimal review intervals.' },
  ];

  const targetAudiences = [
    { title: 'Medical & Nursing Students', desc: 'Master anatomy for USMLE Step 1, NCLEX, and university examinations with high-yield flashcards.' },
    { title: 'Physiotherapy & Allied Health', desc: 'Deep-dive muscle origins, insertions, innervations, and joint kinesiology.' },
    { title: 'Anatomy Professors & Educators', desc: 'Export printable multi-card A4 PDFs and assign structured study decks to students.' },
  ];

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (heroSearchTopic.trim()) {
      navigate(`/generate?topic=${encodeURIComponent(heroSearchTopic.trim())}`);
    }
  };

  return (
    <div className="space-y-16 pb-16">
      <SEO
        title="Anatomy Lab AI — AI-Powered Human Anatomy Learning Platform"
        description="Master human anatomy through interactive 3D models, AI-generated flashcards, spaced repetition, and expert medical masterclasses."
      />

      {/* SECTION 1: HERO SECTION */}
      <section className="relative overflow-hidden pt-8 pb-12 bg-gradient-to-b from-teal-50/50 via-pageBg to-pageBg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Left Text & Search */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center space-x-2 bg-white border border-teal-200 text-teal-800 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider shadow-sm">
              <Sparkles className="w-4 h-4 text-teal-600" />
              <span>AI-Powered Medical Education Platform</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-textPrimary tracking-tight leading-tight">
              Explore the Human Body.{' '}
              <span className="text-teal-600 underline decoration-teal-300">Understand Every Structure.</span>
            </h1>

            <p className="text-base sm:text-lg text-textSecondary leading-relaxed max-w-2xl">
              Discover human anatomy through interactive 3D exploration, AI-powered flashcards, intelligent quizzes, and personalized learning packs designed for medical students, healthcare professionals, and anatomy enthusiasts.
            </p>

            {/* Quick Topic Search Box */}
            <form onSubmit={handleHeroSearchSubmit} className="max-w-xl space-y-3">
              <div className="relative flex items-center shadow-md rounded-2xl bg-white border border-borderLight overflow-hidden p-1.5 focus-within:border-teal-600 transition">
                <Search className="w-5 h-5 text-textSecondary ml-3.5 shrink-0" />
                <input
                  type="text"
                  value={heroSearchTopic}
                  onChange={(e) => setHeroSearchTopic(e.target.value)}
                  placeholder="Enter topic (e.g. Brachial Plexus, Cranial Nerves, Coronary Circulation)..."
                  className="w-full px-3 py-2.5 text-textPrimary placeholder-textSecondary text-xs sm:text-sm focus:outline-none bg-transparent"
                />
                <button
                  type="submit"
                  className="bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs px-5 py-3 rounded-xl transition flex items-center space-x-1.5 shrink-0 shadow-sm"
                >
                  <Sparkles className="w-4 h-4 text-white" />
                  <span>Generate</span>
                </button>
              </div>

              {/* Popular Topic Pills */}
              <div className="flex flex-wrap items-center gap-1.5 text-xs text-textSecondary pt-1">
                <span className="font-bold text-textPrimary text-[11px] uppercase tracking-wider">Popular Topics:</span>
                {popularTopics.map((top) => (
                  <button
                    type="button"
                    key={top}
                    onClick={() => navigate(`/generate?topic=${encodeURIComponent(top)}`)}
                    className="bg-white border border-borderLight hover:border-teal-500 hover:text-teal-700 text-textSecondary px-2.5 py-1 rounded-full text-[11px] font-medium transition shadow-2xs"
                  >
                    {top}
                  </button>
                ))}
              </div>
            </form>

            {/* CTAs */}
            <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
              <Link
                to="/get-started"
                className="w-full sm:w-auto bg-teal-600 hover:bg-teal-700 text-white font-bold text-base px-8 py-4 rounded-xl shadow-md transition flex items-center justify-center space-x-2"
              >
                <span>Start Learning</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/encyclopedia"
                className="w-full sm:w-auto bg-white hover:bg-mutedBg text-textPrimary font-bold text-base px-8 py-4 rounded-xl border border-borderLight shadow-sm transition flex items-center justify-center space-x-2"
              >
                <BookOpen className="w-5 h-5 text-teal-600" />
                <span>Explore Anatomy</span>
              </Link>
            </div>
          </div>

          {/* Hero Right: 3D / Visual Graphic */}
          <div className="lg:col-span-5 relative">
            <div className="bg-white border border-borderLight rounded-3xl p-6 shadow-card-hover space-y-4 text-center">
              <div className="h-72 w-full rounded-2xl overflow-hidden relative group border border-borderLight bg-pageBg">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/7/7b/Coronary_arteries.svg"
                  alt="Anatomy 3D Illustration"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-textPrimary/70 via-transparent to-transparent flex items-end p-4">
                  <span className="text-white font-bold text-sm">Heart Conduction System & SA Node</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-textSecondary px-2">
                <span>Medically Verified Illustration</span>
                <span className="font-bold text-teal-700">3D Orbit Enabled</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: EDUCATIONAL INTRODUCTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <span className="text-xs font-extrabold uppercase tracking-widest text-teal-700">Our Mission</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-textPrimary">Anatomy Learning, Reimagined.</h2>
          <p className="text-sm sm:text-base text-textSecondary leading-relaxed">
            Anatomy Lab AI simplifies human anatomy through interactive educational technology, structured AI generation, and 3D visualization.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white border border-borderLight rounded-2xl p-8 space-y-4 shadow-card-soft hover:shadow-card-hover transition text-left">
            <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center font-bold text-xl">
              👁️
            </div>
            <h3 className="text-lg font-bold text-textPrimary">Understand Structures Visually</h3>
            <p className="text-xs text-textSecondary leading-relaxed">
              Examine anatomical structures, organ relationships, vessel pathways, and 3D layers in high resolution.
            </p>
          </div>

          <div className="bg-white border border-borderLight rounded-2xl p-8 space-y-4 shadow-card-soft hover:shadow-card-hover transition text-left">
            <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center font-bold text-xl">
              ⚡
            </div>
            <h3 className="text-lg font-bold text-textPrimary">Intelligent Flashcards & Quizzes</h3>
            <p className="text-xs text-textSecondary leading-relaxed">
              Generate AI flashcard decks tailored to your exact curriculum, difficulty level, and examination board.
            </p>
          </div>

          <div className="bg-white border border-borderLight rounded-2xl p-8 space-y-4 shadow-card-soft hover:shadow-card-hover transition text-left">
            <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center font-bold text-xl">
              📈
            </div>
            <h3 className="text-lg font-bold text-textPrimary">Spaced Repetition Mastery</h3>
            <p className="text-xs text-textSecondary leading-relaxed">
              Study smarter with scientific FSRS algorithm review schedules that adapt to your personal recall difficulty.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: EXPLORE THE HUMAN BODY */}
      <section className="bg-mutedBg/50 py-16 border-y border-borderLight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-teal-700">Anatomical Atlas</span>
              <h2 className="text-3xl font-extrabold text-textPrimary">Explore Human Body Systems</h2>
              <p className="text-xs sm:text-sm text-textSecondary">Browse all 11 major anatomical systems with detailed structures and cards</p>
            </div>
            <Link to="/encyclopedia" className="text-xs font-bold text-teal-700 hover:underline flex items-center space-x-1">
              <span>View All Systems</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {bodySystems.map((sys) => (
              <div
                key={sys.name}
                className="bg-white border border-borderLight rounded-2xl overflow-hidden hover:shadow-card-hover transition group flex flex-col justify-between"
              >
                <div className="h-44 overflow-hidden relative border-b border-borderLight bg-pageBg">
                  <img
                    src={sys.image}
                    alt={sys.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-textPrimary/80 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 text-2xl">{sys.icon}</span>
                  <span className="absolute bottom-3 left-3 text-base font-bold text-white">
                    {sys.name} System
                  </span>
                </div>

                <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                  <p className="text-xs text-textSecondary leading-relaxed">{sys.desc}</p>
                  <Link
                    to={`/encyclopedia?system=${encodeURIComponent(sys.name)}`}
                    className="w-full text-center py-2.5 bg-teal-50 hover:bg-teal-600 hover:text-white text-teal-700 font-bold text-xs rounded-xl transition block"
                  >
                    Explore {sys.name}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: AI ANATOMY LEARNING TOOLS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <span className="text-xs font-extrabold uppercase tracking-widest text-teal-700">Interactive Suite</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-textPrimary">Powerful AI Anatomy Learning Tools</h2>
          <p className="text-sm text-textSecondary">Everything you need to study, practice, and master medical anatomy.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {learningToolsList.map((tool) => {
            const Icon = tool.icon;
            return (
              <div
                key={tool.name}
                className="bg-white border border-borderLight rounded-2xl p-6 space-y-4 shadow-card-soft hover:shadow-card-hover transition flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-textPrimary">{tool.name}</h3>
                  <p className="text-xs text-textSecondary leading-relaxed">{tool.desc}</p>
                </div>

                <Link
                  to={tool.path}
                  className="inline-flex items-center space-x-1 text-xs font-bold text-teal-700 hover:underline pt-2"
                >
                  <span>Launch {tool.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 5: HOW THE GENERATOR WORKS */}
      <section className="bg-white border-y border-borderLight py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="max-w-2xl mx-auto text-center space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-teal-700">3-Step Workflow</span>
            <h2 className="text-3xl font-extrabold text-textPrimary">How the AI Flashcard Generator Works</h2>
            <p className="text-sm text-textSecondary">Create original visual anatomy flashcard decks in seconds</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-3 p-6 bg-pageBg rounded-2xl border border-borderLight">
              <div className="w-10 h-10 rounded-full bg-teal-600 text-white font-extrabold text-base flex items-center justify-center mx-auto">1</div>
              <h3 className="text-base font-bold text-textPrimary">Choose Anatomy Topic</h3>
              <p className="text-xs text-textSecondary leading-relaxed">Enter any topic such as Brachial Plexus, Cranial Nerves, or Rotator Cuff muscles.</p>
            </div>

            <div className="space-y-3 p-6 bg-pageBg rounded-2xl border border-borderLight">
              <div className="w-10 h-10 rounded-full bg-teal-600 text-white font-extrabold text-base flex items-center justify-center mx-auto">2</div>
              <h3 className="text-base font-bold text-textPrimary">Generate Cards & Illustrations</h3>
              <p className="text-xs text-textSecondary leading-relaxed">Our AI engine references OpenStax & Gray\'s Anatomy to generate structured cards.</p>
            </div>

            <div className="space-y-3 p-6 bg-pageBg rounded-2xl border border-borderLight">
              <div className="w-10 h-10 rounded-full bg-teal-600 text-white font-extrabold text-base flex items-center justify-center mx-auto">3</div>
              <h3 className="text-base font-bold text-textPrimary">Study, Edit & Export</h3>
              <p className="text-xs text-textSecondary leading-relaxed">Study with FSRS, customize designs in Flashcard Studio, and export to PDF or Anki.</p>
            </div>
          </div>

          {/* Interactive Card Preview */}
          <div className="max-w-xl mx-auto cursor-pointer" onClick={() => setIsFlippedDemoCard(!isFlippedDemoCard)}>
            <div className="bg-white border-2 border-teal-500 rounded-3xl p-8 shadow-card-hover text-center space-y-4">
              <div className="flex items-center justify-between text-xs text-textSecondary">
                <span className="bg-teal-50 text-teal-700 font-bold px-3 py-1 rounded-full">Cardiovascular System</span>
                <span className="flex items-center space-x-1 text-teal-700 font-semibold"><RotateCw className="w-3.5 h-3.5" /><span>Click to Flip</span></span>
              </div>

              {!isFlippedDemoCard ? (
                <div className="py-6 space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-textSecondary">Question (Front)</span>
                  <h4 className="text-xl font-bold text-textPrimary">What is the primary physiological pacemaker of the human heart?</h4>
                </div>
              ) : (
                <div className="py-4 space-y-2 text-left">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700">Answer (Back)</span>
                  <h4 className="text-xl font-bold text-textPrimary">Sinoatrial (SA) Node</h4>
                  <p className="text-xs text-textSecondary leading-relaxed">Located in the posterolateral right atrium. Generates spontaneous action potentials at 60-100 bpm.</p>
                </div>
              )}
            </div>
          </div>

          <div className="text-center pt-2">
            <Link to="/generate" className="bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm px-8 py-3.5 rounded-xl shadow-md transition inline-flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-white" />
              <span>Generate Your First Flashcards</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 8: LATEST ANATOMY ARTICLES (BLOG) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-teal-700">Anatomy Insights</span>
            <h2 className="text-3xl font-extrabold text-textPrimary">Latest Educational Articles</h2>
            <p className="text-xs sm:text-sm text-textSecondary">Explore scientific breakdowns, study guides, and clinical notes</p>
          </div>
          <Link to="/blog" className="text-xs font-bold text-teal-700 hover:underline flex items-center space-x-1">
            <span>Explore All Articles</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {INITIAL_BLOG_POSTS.map((post) => (
            <article key={post.id} className="bg-white border border-borderLight rounded-2xl overflow-hidden hover:shadow-card-hover transition flex flex-col justify-between">
              <div>
                <div className="h-44 overflow-hidden relative border-b border-borderLight bg-pageBg">
                  <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
                  <span className="absolute top-3 left-3 bg-white/95 text-teal-700 text-[10px] font-extrabold px-2.5 py-1 rounded-md uppercase tracking-wider border border-borderLight">
                    {post.category}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center space-x-2 text-[11px] text-textSecondary">
                    <span>{post.publishedAt}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-base font-bold text-textPrimary leading-snug line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-xs text-textSecondary line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-borderLight/60 mt-4">
                <Link to={`/blog/${post.slug}`} className="inline-flex items-center space-x-1 text-xs font-bold text-teal-700 hover:underline pt-3">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 9: WHO IS ANATOMY LAB AI FOR? */}
      <section className="bg-mutedBg/40 border-y border-borderLight py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="max-w-2xl mx-auto text-center space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-teal-700">Designed For Healthcare</span>
            <h2 className="text-3xl font-extrabold text-textPrimary">Who is Anatomy Lab AI For?</h2>
            <p className="text-sm text-textSecondary">Tailored learning tools for students, educators, and clinicians</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {targetAudiences.map((aud) => (
              <div key={aud.title} className="bg-white border border-borderLight rounded-2xl p-6 space-y-3 shadow-card-soft">
                <div className="flex items-center space-x-2 text-teal-700 font-bold text-base">
                  <Check className="w-5 h-5 text-teal-600" />
                  <h3>{aud.title}</h3>
                </div>
                <p className="text-xs text-textSecondary leading-relaxed">{aud.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: FINAL CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-teal-700 text-white rounded-3xl p-10 sm:p-14 text-center space-y-6 shadow-2xl border border-teal-600">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white drop-shadow-md">
            Your Journey Into Human Anatomy Starts Here.
          </h2>
          <p className="text-sm sm:text-base text-teal-100 max-w-xl mx-auto leading-relaxed font-medium">
            Explore. Learn. Practice. Master the human body with Anatomy Lab AI today.
          </p>
          <Link
            to="/get-started"
            className="inline-block bg-white text-teal-800 font-extrabold text-base px-9 py-4 rounded-xl shadow-xl hover:bg-teal-50 transition transform hover:-translate-y-0.5"
          >
            Get Started Free
          </Link>
        </div>
      </section>
    </div>
  );
};

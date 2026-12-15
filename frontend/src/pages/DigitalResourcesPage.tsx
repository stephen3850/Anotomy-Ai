import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layers, FileText, Download, Sparkles, Filter, Search, CheckCircle2, BookOpen } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { SEED_DECKS } from '../services/seedData';

export const DigitalResourcesPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const resourceTypes = ['All', 'Flashcard Decks', 'Printable PDF Sheets', '3D Models', 'Quizzes'];

  const resources = [
    {
      id: 'res-1',
      title: 'Cardiovascular Conduction & Coronary Circulation Deck',
      type: 'Flashcard Decks',
      category: 'Cardiovascular',
      description: 'High-yield flashcards covering SA node, AV node, Bundle of His, Purkinje fibers, and LAD coronary branches.',
      format: 'Interactive & Printable PDF',
      count: '2 Flashcards',
      action: () => navigate('/study?deckId=deck-cardio-1'),
      actionLabel: 'Study Deck',
    },
    {
      id: 'res-2',
      title: 'Rotator Cuff & Shoulder Girdle Myology Pack',
      type: 'Flashcard Decks',
      category: 'Muscular',
      description: 'Master origin, insertion, action, innervation, and clinical pathology of Supraspinatus, Infraspinatus, Teres Minor, and Subscapularis.',
      format: 'Interactive & Printable PDF',
      count: '1 Flashcard',
      action: () => navigate('/study?deckId=deck-upper-limb-1'),
      actionLabel: 'Study Deck',
    },
    {
      id: 'res-3',
      title: 'Cranial Nerves I–XII Exit Foramina & Lesions Guide',
      type: 'Flashcard Decks',
      category: 'Nervous',
      description: 'All 12 cranial nerves, skull exit foramina, parasympathetic ganglia, sensory/motor distribution, and physical exam findings.',
      format: 'Interactive & Printable PDF',
      count: '1 Flashcard',
      action: () => navigate('/study?deckId=deck-cranial-1'),
      actionLabel: 'Study Deck',
    },
    {
      id: 'res-4',
      title: '3D Human Heart & Coronary Circulation Viewport',
      type: '3D Models',
      category: 'Cardiovascular',
      description: 'Interactive 360° 3D mesh model of the human heart with solid, wireframe, and transparent anatomical layer toggles.',
      format: 'Three.js 3D Viewport',
      count: 'Interactive 3D',
      action: () => navigate('/3d-explorer'),
      actionLabel: 'Explore 3D Model',
    },
    {
      id: 'res-5',
      title: 'Comprehensive Neuroanatomy & Cranial Nerve Examination Quiz',
      type: 'Quizzes',
      category: 'Nervous',
      description: 'Practice exam testing cranial nerve pathways, foramina exits, motor/sensory distribution, and lesion signs with instant answer feedback.',
      format: 'Interactive Quiz',
      count: 'Exam Practice',
      action: () => navigate('/quiz'),
      actionLabel: 'Take Quiz',
    },
  ];

  const filteredResources = resources.filter((r) => {
    const matchesType = selectedType === 'All' || r.type === selectedType;
    const matchesSearch =
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <SEO
        title="Digital Educational Resources & Study Packs"
        description="Browse accredited anatomy flashcard decks, printable A4 PDF sheets, interactive 3D models, and practice quizzes."
      />

      {/* Header */}
      <div className="max-w-3xl mx-auto text-center space-y-3">
        <div className="inline-flex items-center space-x-2 bg-teal-50 border border-teal-200 text-teal-700 px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider">
          <Layers className="w-3.5 h-3.5 text-teal-600" />
          <span>Educational Resource Library</span>
        </div>
        <h1 className="text-4xl font-extrabold text-textPrimary tracking-tight">Digital Anatomy Resources</h1>
        <p className="text-sm text-textSecondary leading-relaxed">
          Access high-yield flashcard decks, printable PDF sheets, 3D anatomical viewports, and practice exams.
        </p>
      </div>

      {/* Search & Type Toolbar */}
      <div className="bg-white border border-borderLight rounded-2xl p-4 shadow-card-soft space-y-4">
        <div className="relative max-w-xl mx-auto">
          <Search className="w-5 h-5 text-textSecondary absolute left-3.5 top-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search digital resources by title or system..."
            className="w-full bg-pageBg border border-borderLight focus:border-teal-600 rounded-xl pl-10 pr-4 py-2.5 text-xs text-textPrimary placeholder-textSecondary focus:outline-none"
          />
        </div>

        <div className="flex items-center space-x-2 overflow-x-auto pb-2 justify-start sm:justify-center">
          <Filter className="w-4 h-4 text-textSecondary shrink-0 ml-2" />
          {resourceTypes.map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition shrink-0 border ${
                selectedType === type
                  ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                  : 'bg-pageBg border-borderLight text-textSecondary hover:border-teal-600/50'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Resource Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map((res) => (
          <div
            key={res.id}
            className="bg-white border border-borderLight rounded-2xl p-6 space-y-4 shadow-card-soft hover:shadow-card-hover transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="bg-teal-50 border border-teal-200 text-teal-700 text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  {res.category} System
                </span>
                <span className="text-[10px] text-textSecondary font-semibold">{res.format}</span>
              </div>

              <h3 className="text-base font-bold text-textPrimary leading-snug">{res.title}</h3>
              <p className="text-xs text-textSecondary leading-relaxed">{res.description}</p>
            </div>

            <div className="pt-4 border-t border-borderLight flex items-center justify-between">
              <span className="text-xs font-semibold text-textSecondary">{res.count}</span>
              <button
                onClick={res.action}
                className="bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs px-4 py-2 rounded-xl transition shadow-md"
              >
                {res.actionLabel}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

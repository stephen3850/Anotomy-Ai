import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { BookOpen, Search, Sparkles, Heart, Brain, Activity, Shield, ArrowRight } from 'lucide-react';
import { BodySystem, AnatomyStructure } from '../types';

export const EncyclopediaPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const systemParam = searchParams.get('system') as BodySystem | null;

  const [selectedSystem, setSelectedSystem] = useState<BodySystem>(systemParam || 'Cardiovascular');
  const [searchQuery, setSearchQuery] = useState('');

  const sampleStructures: AnatomyStructure[] = [
    {
      id: 'struct-1',
      name: 'Sinoatrial (SA) Node',
      latinName: 'Nodus sinoatrialis',
      system: 'Cardiovascular',
      region: 'Thorax',
      description: 'The natural cardiac pacemaker located in the posterolateral right atrial wall.',
      location: 'Posterolateral wall of right atrium near superior vena cava junction.',
      primaryFunction: 'Initiates electrical action potentials propagating across atrial walls to AV node.',
      clinicalSignificance: 'Degeneration leads to Sick Sinus Syndrome, bradycardia, and requirement for electronic pacemaker placement.',
      bloodSupply: 'Sinoatrial nodal artery (branch of Right Coronary Artery in ~60% of people).',
      imageUrl: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 'struct-2',
      name: 'Brachial Plexus (C5–T1)',
      latinName: 'Plexus brachialis',
      system: 'Nervous',
      region: 'Upper Limb & Neck',
      description: 'Nerve network formed by ventral rami of C5 to T1 providing motor and sensory supply to upper extremity.',
      location: 'Passes through posterior triangle of neck between anterior and middle scalene muscles into axilla.',
      primaryFunction: 'Innervates all muscles and skin of the shoulder girdle and upper extremity.',
      clinicalSignificance: 'Erb-Duchenne palsy (C5–C6 injury, waiter\'s tip hand) vs Klumpke palsy (C8–T1 injury, claw hand).',
      imageUrl: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 'struct-3',
      name: 'Supraspinatus Muscle',
      latinName: 'Musculus supraspinatus',
      system: 'Muscular',
      region: 'Shoulder Girdle',
      description: 'One of the four rotator cuff muscles occupying the supraspinous fossa of scapula.',
      location: 'Supraspinous fossa of scapula inserting into greater tubercle of humerus.',
      primaryFunction: 'Initiates first 0–15 degrees of glenohumeral abduction and stabilizes humeral head.',
      origin: 'Supraspinous fossa of scapula.',
      insertion: 'Superior facet of greater tubercle of humerus.',
      innervation: 'Suprascapular nerve (C5, C6).',
      clinicalSignificance: 'Most vulnerable rotator cuff tendon to subacromial impingement and tears.',
      imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
    },
  ];

  const filtered = sampleStructures.filter(
    (s) =>
      s.system === selectedSystem &&
      (s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-8 py-4 max-w-6xl mx-auto">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center space-x-2 bg-turquoise-500/10 border border-turquoise-500/30 text-turquoise-300 px-3 py-1 rounded-full text-xs font-semibold">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Human Anatomy Atlas & Encyclopedia</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white">Anatomy Encyclopedia</h1>
        <p className="text-sm text-slate-300">
          Explore all 11 human body systems, anatomical structures, clinical notes, and generate instant study flashcards.
        </p>
      </div>

      {/* System Selector Pills */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2">
        {[
          'Cardiovascular',
          'Muscular',
          'Nervous',
          'Skeletal',
          'Respiratory',
          'Digestive',
          'Endocrine',
          'Urinary',
        ].map((sys) => (
          <button
            key={sys}
            onClick={() => setSelectedSystem(sys as BodySystem)}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition shrink-0 border ${
              selectedSystem === sys
                ? 'bg-turquoise-500 text-navy-900 border-turquoise-400 shadow-glow-turquoise'
                : 'bg-navy-800 border-navy-700 text-slate-300 hover:border-slate-500'
            }`}
          >
            {sys} System
          </button>
        ))}
      </div>

      {/* Structure Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="bg-navy-800/80 border border-navy-700/80 rounded-3xl p-6 space-y-4 hover:border-turquoise-500/50 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-turquoise-400 uppercase tracking-widest">
                  {item.region}
                </span>
                <span className="text-xs text-slate-400 italic">{item.latinName}</span>
              </div>

              <h2 className="text-xl font-bold text-white">{item.name}</h2>
              <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>

              <div className="space-y-2 pt-2 text-xs text-slate-300 border-t border-navy-700/60">
                <p><strong className="text-white">Location:</strong> {item.location}</p>
                <p><strong className="text-white">Function:</strong> {item.primaryFunction}</p>
                {item.innervation && <p><strong className="text-turquoise-300">Innervation:</strong> {item.innervation}</p>}
                {item.bloodSupply && <p><strong className="text-amber-300">Blood Supply:</strong> {item.bloodSupply}</p>}
                <div className="bg-rose-500/10 border border-rose-500/30 text-rose-300 p-3 rounded-xl">
                  <strong>Clinical Significance:</strong> {item.clinicalSignificance}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-navy-700/60">
              <button
                onClick={() => navigate(`/generate?topic=${encodeURIComponent(item.name)}`)}
                className="w-full bg-turquoise-500 hover:bg-turquoise-400 text-navy-900 font-bold text-xs py-3 rounded-xl transition flex items-center justify-center space-x-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Generate Flashcards for {item.name}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

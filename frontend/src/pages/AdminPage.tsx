import React, { useState } from 'react';
import { Shield, Users, Layers, AlertTriangle, DollarSign, CheckCircle2 } from 'lucide-react';

export const AdminPage: React.FC = () => {
  const [reviewFilter, setReviewFilter] = useState<'All' | 'AI Generated' | 'Under Review' | 'Approved'>('AI Generated');

  const contentItems = [
    { id: '1', title: 'Sinoatrial (SA) Node Conduction', status: 'Approved', author: 'AI Generator', date: '2025-01-10' },
    { id: '2', title: 'Brachial Plexus Nerve Roots', status: 'AI Generated', author: 'AI Generator', date: '2025-01-12' },
    { id: '3', title: 'Femoral Triangle & Sheath', status: 'Under Review', author: 'Dr. Sarah', date: '2025-01-14' },
  ];

  return (
    <div className="space-y-8 py-4 max-w-6xl mx-auto">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 px-3 py-1 rounded-full text-xs font-semibold">
          <Shield className="w-3.5 h-3.5" />
          <span>System Administration</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white">Administration & Content Audit</h1>
        <p className="text-xs text-slate-400">Review AI-generated content, manage users, and monitor Gemini API spending quotas.</p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-navy-800/80 border border-navy-700 p-6 rounded-2xl space-y-2">
          <span className="text-[10px] uppercase font-bold text-slate-400">Registered Users</span>
          <div className="text-2xl font-extrabold text-white flex items-center justify-between">
            <span>1,420</span>
            <Users className="w-5 h-5 text-turquoise-400" />
          </div>
        </div>

        <div className="bg-navy-800/80 border border-navy-700 p-6 rounded-2xl space-y-2">
          <span className="text-[10px] uppercase font-bold text-slate-400">Total AI Decks Generated</span>
          <div className="text-2xl font-extrabold text-white flex items-center justify-between">
            <span>8,950</span>
            <Layers className="w-5 h-5 text-electric-400" />
          </div>
        </div>

        <div className="bg-navy-800/80 border border-navy-700 p-6 rounded-2xl space-y-2">
          <span className="text-[10px] uppercase font-bold text-slate-400">Estimated API Cost (Month)</span>
          <div className="text-2xl font-extrabold text-emerald-400 flex items-center justify-between">
            <span>$42.80</span>
            <DollarSign className="w-5 h-5 text-emerald-400" />
          </div>
        </div>
      </div>

      {/* Content Approval Workflow Table */}
      <div className="bg-navy-800/80 border border-navy-700/80 rounded-3xl p-6 space-y-4 shadow-xl">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">Content Medical Review Queue</h2>
          <div className="flex space-x-2">
            {['All', 'AI Generated', 'Under Review', 'Approved'].map((f) => (
              <button
                key={f}
                onClick={() => setReviewFilter(f as any)}
                className={`text-xs px-3 py-1.5 rounded-xl border font-semibold transition ${
                  reviewFilter === f ? 'bg-turquoise-500 text-navy-900 border-turquoise-400' : 'bg-navy-900 border-navy-700 text-slate-300'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-navy-700 text-xs">
          {contentItems.map((item) => (
            <div key={item.id} className="py-4 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-white text-sm">{item.title}</h3>
                <p className="text-slate-400 text-[11px]">Author: {item.author} • Date: {item.date}</p>
              </div>

              <div className="flex items-center space-x-3">
                <span
                  className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                    item.status === 'Approved'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  }`}
                >
                  {item.status}
                </span>

                <button
                  onClick={() => alert(`Content ID ${item.id} marked as Medically Approved!`)}
                  className="bg-turquoise-500 hover:bg-turquoise-400 text-navy-900 font-bold px-3 py-1.5 rounded-lg transition"
                >
                  Approve
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

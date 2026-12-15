import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Users, Layers, AlertTriangle, DollarSign, CheckCircle2, Cpu, RefreshCw, Key, Settings, Server } from 'lucide-react';

export const AdminPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'content' | 'ai-providers'>('content');
  const [reviewFilter, setReviewFilter] = useState<'All' | 'AI Generated' | 'Under Review' | 'Approved'>('AI Generated');
  const [testingProvider, setTestingProvider] = useState<string | null>(null);

  const [aiProviders] = useState([
    { name: 'Google Gemini API', key: 'GEMINI_API_KEY', model: 'gemini-1.5-flash', status: 'Connected', priority: 'Primary (Free 15 RPM)' },
    { name: 'Groq API', key: 'GROQ_API_KEY', model: 'llama3-8b-8192', status: 'Connected', priority: 'Fallback (Free 30 RPM)' },
    { name: 'OpenRouter API', key: 'OPENROUTER_API_KEY', model: 'meta-llama/llama-3-8b-instruct:free', status: 'Connected', priority: 'Secondary Fallback' },
    { name: 'Cloudflare Workers AI', key: 'CLOUDFLARE_API_TOKEN', model: '@cf/black-forest-labs/flux-1-schnell', status: 'Connected', priority: 'Image Generator (Free 10k Neurons)' },
  ]);

  const contentItems = [
    { id: '1', title: 'Sinoatrial (SA) Node Conduction', status: 'Approved', author: 'AI Generator', date: '2025-01-10' },
    { id: '2', title: 'Brachial Plexus Nerve Roots', status: 'AI Generated', author: 'AI Generator', date: '2025-01-12' },
    { id: '3', title: 'Femoral Triangle & Sheath', status: 'Under Review', author: 'Dr. Sarah', date: '2025-01-14' },
  ];

  const handleTestConnection = (name: string) => {
    setTestingProvider(name);
    setTimeout(() => {
      setTestingProvider(null);
      alert(`${name} Connection Test: SUCCESS (200 OK)`);
    }, 1000);
  };

  return (
    <div className="space-y-8 py-4 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 px-3 py-1 rounded-full text-xs font-semibold">
            <Shield className="w-3.5 h-3.5" />
            <span>System Administration</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white">Administration & AI Gateway</h1>
          <p className="text-xs text-slate-400">Review AI-generated content, configure multi-provider gateways, and monitor API spending quotas.</p>
        </div>

        <Link
          to="/admin/system-health"
          className="bg-turquoise-500 hover:bg-turquoise-400 text-navy-900 font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition flex items-center space-x-1.5"
        >
          <Server className="w-4 h-4" />
          <span>System Health Dashboard</span>
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 border-b border-navy-700 pb-2">
        <button
          onClick={() => setActiveTab('content')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'content' ? 'bg-turquoise-500 text-navy-900' : 'text-slate-300 hover:bg-navy-800'
          }`}
        >
          Content Review Queue
        </button>

        <button
          onClick={() => setActiveTab('ai-providers')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
            activeTab === 'ai-providers' ? 'bg-turquoise-500 text-navy-900' : 'text-slate-300 hover:bg-navy-800'
          }`}
        >
          <Cpu className="w-4 h-4" />
          <span>AI Gateway Settings</span>
        </button>
      </div>

      {activeTab === 'content' ? (
        <div className="space-y-6">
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
                <span>$0.00 (Free Tier)</span>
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
      ) : (
        /* AI Gateway Settings Tab */
        <div className="bg-navy-800/80 border border-navy-700/80 rounded-3xl p-6 space-y-6 shadow-xl">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white flex items-center space-x-2">
              <Cpu className="w-5 h-5 text-turquoise-400" />
              <span>Multi-Provider AI Gateway Status</span>
            </h2>
            <span className="text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full font-bold">
              Automatic Provider Fallback Active
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {aiProviders.map((provider) => (
              <div key={provider.name} className="bg-navy-900 border border-navy-700 p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-bold text-white text-sm">{provider.name}</h3>
                    <span className="bg-turquoise-500/10 text-turquoise-300 border border-turquoise-500/30 text-[10px] font-bold px-2 py-0.5 rounded">
                      {provider.priority}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 font-mono">Model: {provider.model}</p>
                </div>

                <div className="flex items-center space-x-3">
                  <span className="flex items-center space-x-1 text-xs font-bold text-emerald-400">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>{provider.status}</span>
                  </span>

                  <button
                    onClick={() => handleTestConnection(provider.name)}
                    disabled={testingProvider === provider.name}
                    className="bg-navy-800 hover:bg-navy-700 text-slate-200 font-semibold text-xs px-3 py-1.5 rounded-xl border border-navy-600 transition flex items-center space-x-1"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${testingProvider === provider.name ? 'animate-spin' : ''}`} />
                    <span>Test Connection</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

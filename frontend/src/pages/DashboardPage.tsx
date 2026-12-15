import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BarChart3,
  Sparkles,
  Flame,
  Layers,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Award,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import { useAuthStore } from '../stores/useAuthStore';
import { useFlashcardStore } from '../stores/useFlashcardStore';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { decks } = useFlashcardStore();

  const studyData = [
    { day: 'Mon', cards: 25 },
    { day: 'Tue', cards: 40 },
    { day: 'Wed', cards: 15 },
    { day: 'Thu', cards: 50 },
    { day: 'Fri', cards: 35 },
    { day: 'Sat', cards: 60 },
    { day: 'Sun', cards: 45 },
  ];

  return (
    <div className="space-y-8 py-4 max-w-6xl mx-auto">
      {/* Welcome Bar */}
      <div className="bg-gradient-to-r from-navy-800 to-navy-700 border border-turquoise-500/30 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-2xl">
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-turquoise-400 text-xs font-bold uppercase tracking-wider">
            <Award className="w-4 h-4" />
            <span>Student Dashboard</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white">Welcome back, {user?.name || 'Alex'}!</h1>
          <p className="text-xs text-slate-300">You are on a {user?.streakDays || 5}-day study streak. Keep mastering human anatomy!</p>
        </div>

        <button
          onClick={() => navigate('/generate')}
          className="bg-turquoise-500 hover:bg-turquoise-400 text-navy-900 font-bold text-xs px-6 py-3.5 rounded-2xl shadow-glow-turquoise transition flex items-center space-x-2"
        >
          <Sparkles className="w-4 h-4" />
          <span>Generate New Flashcards</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-navy-800/80 border border-navy-700 p-5 rounded-2xl space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Total Cards Created</span>
          <div className="text-2xl font-extrabold text-white">124</div>
        </div>

        <div className="bg-navy-800/80 border border-navy-700 p-5 rounded-2xl space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Cards Studied</span>
          <div className="text-2xl font-extrabold text-turquoise-400">270</div>
        </div>

        <div className="bg-navy-800/80 border border-navy-700 p-5 rounded-2xl space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Learning Accuracy</span>
          <div className="text-2xl font-extrabold text-emerald-400">92%</div>
        </div>

        <div className="bg-navy-800/80 border border-navy-700 p-5 rounded-2xl space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Current Streak</span>
          <div className="text-2xl font-extrabold text-amber-400 flex items-center space-x-1">
            <Flame className="w-5 h-5 fill-amber-400" />
            <span>{user?.streakDays || 5} Days</span>
          </div>
        </div>
      </div>

      {/* Analytics Chart */}
      <div className="bg-navy-800/80 border border-navy-700/80 rounded-3xl p-6 space-y-4 shadow-xl">
        <h2 className="text-base font-bold text-white flex items-center space-x-2">
          <BarChart3 className="w-5 h-5 text-turquoise-400" />
          <span>Weekly Flashcards Studied</span>
        </h2>

        <div className="h-64 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={studyData}>
              <XAxis dataKey="day" stroke="#94A3B8" fontSize={12} />
              <YAxis stroke="#94A3B8" fontSize={12} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0B1120', borderColor: '#14B8A6', borderRadius: '12px' }}
              />
              <Bar dataKey="cards" fill="#14B8A6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

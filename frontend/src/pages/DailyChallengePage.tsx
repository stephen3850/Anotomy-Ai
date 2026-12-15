import React, { useState } from 'react';
import { Trophy, Flame, CheckCircle2, Star, Sparkles } from 'lucide-react';
import { useAuthStore } from '../stores/useAuthStore';

export const DailyChallengePage: React.FC = () => {
  const { user } = useAuthStore();
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [completed, setCompleted] = useState(false);

  const challenge = {
    date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    question: 'Which cranial nerve passes through the jugular foramen along with the Glossopharyngeal (CN IX) and Accessory (CN XI) nerves?',
    options: ['Hypoglossal Nerve (CN XII)', 'Vagus Nerve (CN X)', 'Abducens Nerve (CN VI)', 'Facial Nerve (CN VII)'],
    correctIndex: 1,
    explanation: 'CN IX, CN X, and CN XI exit the posterior cranial fossa via the Jugular Foramen.',
    points: 100,
  };

  const handleSelect = (idx: number) => {
    if (completed) return;
    setSelectedOption(idx);
    setCompleted(true);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 py-4">
      <div className="space-y-2 text-center">
        <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 px-3 py-1 rounded-full text-xs font-semibold">
          <Trophy className="w-3.5 h-3.5" />
          <span>Daily Anatomy Streak</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white">Daily Anatomy Challenge</h1>
        <p className="text-xs text-slate-400">{challenge.date} • Earn 100 XP Points</p>
      </div>

      <div className="bg-navy-800/80 border border-navy-700/80 rounded-3xl p-8 space-y-6 shadow-2xl">
        <div className="flex items-center justify-between text-xs text-amber-400 font-bold border-b border-navy-700 pb-4">
          <span className="flex items-center space-x-1">
            <Flame className="w-4 h-4 fill-amber-400" />
            <span>{user?.streakDays || 5} Day Streak</span>
          </span>
          <span>+{challenge.points} XP</span>
        </div>

        <h2 className="text-lg font-bold text-white leading-relaxed">{challenge.question}</h2>

        <div className="space-y-3">
          {challenge.options.map((opt, idx) => {
            let style = 'bg-navy-900 border-navy-700 text-slate-200 hover:border-slate-500';
            if (completed) {
              if (idx === challenge.correctIndex) {
                style = 'bg-emerald-500/20 border-emerald-400 text-emerald-300';
              } else if (idx === selectedOption) {
                style = 'bg-rose-500/20 border-rose-400 text-rose-300';
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                className={`w-full text-left p-4 rounded-2xl border font-semibold text-xs transition ${style}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {completed && (
          <div className="bg-navy-900 p-4 rounded-2xl border border-navy-700 text-xs text-slate-300 space-y-2">
            <p className="font-bold text-turquoise-300">Explanation:</p>
            <p>{challenge.explanation}</p>
          </div>
        )}
      </div>
    </div>
  );
};

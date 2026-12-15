import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BrainCircuit, Lock, Mail, ArrowRight } from 'lucide-react';
import { useAuthStore } from '../stores/useAuthStore';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Log user in
    login(
      {
        id: 'user-789',
        email: email || 'student@anatomylab.ai',
        name: email ? email.split('@')[0] : 'Alex Rivera',
        role: 'Student',
        plan: 'Pro',
        generationQuotaUsed: 0,
        generationQuotaLimit: 100,
        streakDays: 1,
        lastActiveDate: new Date().toISOString(),
        createdAt: new Date().toISOString(),
      },
      'token-abc-123'
    );
    navigate('/dashboard');
  };

  return (
    <div className="max-w-md mx-auto py-12 space-y-6">
      <div className="text-center space-y-2">
        <div className="w-12 h-12 bg-turquoise-500 rounded-2xl p-2 mx-auto flex items-center justify-center">
          <BrainCircuit className="w-8 h-8 text-navy-900" />
        </div>
        <h1 className="text-2xl font-bold text-white">
          {isRegister ? 'Create Your Account' : 'Sign In to Anatomy Lab AI'}
        </h1>
        <p className="text-xs text-slate-400">Access personalized AI flashcards and 3D study tools.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-navy-800/80 border border-navy-700/80 rounded-3xl p-6 space-y-4 shadow-2xl">
        <div className="space-y-1">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">Email Address</label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@medschool.edu"
              className="w-full bg-navy-900 border border-navy-600 focus:border-turquoise-400 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">Password</label>
          <div className="relative">
            <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full bg-navy-900 border border-navy-600 focus:border-turquoise-400 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-turquoise-500 hover:bg-turquoise-400 text-navy-900 font-bold py-3.5 rounded-xl text-xs transition shadow-glow-turquoise flex items-center justify-center space-x-2"
        >
          <span>{isRegister ? 'Register Account' : 'Sign In'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <div className="text-center pt-2">
          <button
            type="button"
            onClick={() => setIsRegister(!isRegister)}
            className="text-xs text-turquoise-400 hover:underline font-semibold"
          >
            {isRegister ? 'Already have an account? Sign in' : "Don't have an account? Register free"}
          </button>
        </div>
      </form>
    </div>
  );
};

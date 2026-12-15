import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Sparkles,
  BookOpen,
  Box,
  BrainCircuit,
  Video,
  FileText,
  Trophy,
  BarChart3,
  Shield,
  Layers,
  Palette,
  HelpCircle,
  Zap,
  Crown,
} from 'lucide-react';
import { useUIStore } from '../../stores/useUIStore';
import { useAuthStore } from '../../stores/useAuthStore';

interface NavItem {
  name: string;
  path: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  badgeColor?: string;
}

export const Sidebar: React.FC = () => {
  const { isSidebarOpen } = useUIStore();
  const { user } = useAuthStore();

  const mainNav: NavItem[] = [
    { name: 'AI Generator', path: '/generate', icon: Sparkles, badge: 'AI', badgeColor: 'bg-turquoise-500/20 text-turquoise-300' },
    { name: 'Bulk Generator', path: '/bulk-generate', icon: Layers, badge: 'Batch', badgeColor: 'bg-amber-500/20 text-amber-300' },
    { name: 'Study Mode', path: '/study', icon: BookOpen },
    { name: 'Visual Studio', path: '/studio', icon: Palette },
    { name: 'Saved Decks', path: '/library', icon: Layers },
    { name: 'Encyclopedia', path: '/encyclopedia', icon: BookOpen },
    { name: '3D Explorer', path: '/3d-explorer', icon: Box, badge: '3D', badgeColor: 'bg-electric-500/20 text-electric-300' },
    { name: 'Quiz Engine', path: '/quiz', icon: BrainCircuit },
    { name: 'AI Tutor', path: '/ai-tutor', icon: HelpCircle },
    { name: 'Video Generator', path: '/video-generator', icon: Video, badge: 'Social', badgeColor: 'bg-pink-500/20 text-pink-300' },
    { name: 'Notes & PDF Upload', path: '/notes-upload', icon: FileText },
    { name: 'Daily Challenge', path: '/daily-challenge', icon: Trophy },
    { name: 'Student Analytics', path: '/dashboard', icon: BarChart3 },
  ];

  if (!isSidebarOpen) return null;

  return (
    <aside className="w-64 bg-navy-900 border-r border-navy-700/60 flex flex-col justify-between shrink-0 min-h-[calc(100vh-65px)] transition-all">
      <div className="p-4 space-y-6">
        {/* Navigation Group */}
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 mb-2">
            Learning Platform
          </p>
          <nav className="space-y-1">
            {mainNav.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                      isActive
                        ? 'bg-gradient-to-r from-turquoise-500/15 to-transparent text-turquoise-300 border-l-4 border-turquoise-400 font-semibold'
                        : 'text-slate-300 hover:text-white hover:bg-navy-800/60'
                    }`
                  }
                >
                  <div className="flex items-center space-x-3">
                    <Icon className="w-4 h-4 text-slate-400 group-hover:text-turquoise-400" />
                    <span>{item.name}</span>
                  </div>
                  {item.badge && (
                    <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${item.badgeColor || 'bg-slate-700 text-slate-300'}`}>
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Administration Section */}
        {user?.role === 'Administrator' || user?.role === 'Content Reviewer' ? (
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 mb-2">
              System Admin
            </p>
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                  isActive ? 'bg-amber-500/15 text-amber-300 border-l-4 border-amber-400' : 'text-slate-300 hover:bg-navy-800/60'
                }`
              }
            >
              <Shield className="w-4 h-4 text-amber-400" />
              <span>Admin Panel</span>
            </NavLink>
          </div>
        ) : null}
      </div>

      {/* Upgrade Banner */}
      <div className="p-4 border-t border-navy-800">
        <div className="bg-gradient-to-br from-navy-800 to-navy-700 border border-turquoise-500/30 rounded-2xl p-4 relative overflow-hidden group">
          <div className="absolute -right-3 -bottom-3 w-16 h-16 bg-turquoise-500/10 rounded-full blur-xl group-hover:bg-turquoise-500/20 transition" />
          <div className="flex items-center space-x-2 text-turquoise-400 mb-1">
            <Crown className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Pro Edition</span>
          </div>
          <p className="text-xs text-slate-300 mb-3">
            Unlimited AI flashcards, 3D structure downloads & social video export.
          </p>
          <NavLink
            to="/pricing"
            className="block text-center w-full py-2 bg-gradient-to-r from-turquoise-500 to-electric-500 hover:from-turquoise-400 hover:to-electric-400 text-navy-900 font-bold text-xs rounded-xl shadow-glow-turquoise transition"
          >
            Upgrade Plan
          </NavLink>
        </div>
      </div>
    </aside>
  );
};

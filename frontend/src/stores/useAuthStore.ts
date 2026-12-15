import { create } from 'zustand';
import { User } from '../types';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isDemoMode: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
  toggleDemoMode: (isDemo: boolean) => void;
  updateUserQuota: (newCount: number) => void;
}

const DEFAULT_DEMO_USER: User = {
  id: 'demo-user-123',
  email: 'student@anatomylab.ai',
  name: 'Alex Rivera (Demo)',
  role: 'Student',
  plan: 'Pro',
  generationQuotaUsed: 12,
  generationQuotaLimit: 100,
  streakDays: 5,
  lastActiveDate: new Date().toISOString(),
  createdAt: '2025-01-01T00:00:00Z',
  profileImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
};

export const useAuthStore = create<AuthState>((set) => ({
  user: DEFAULT_DEMO_USER,
  token: 'demo-token-xyz',
  isAuthenticated: true,
  isDemoMode: true,
  login: (user, token) => set({ user, token, isAuthenticated: true }),
  logout: () => set({ user: null, token: null, isAuthenticated: false }),
  toggleDemoMode: (isDemo) =>
    set((state) => ({
      isDemoMode: isDemo,
      user: isDemo ? DEFAULT_DEMO_USER : state.user,
    })),
  updateUserQuota: (newCount) =>
    set((state) => ({
      user: state.user ? { ...state.user, generationQuotaUsed: newCount } : null,
    })),
}));

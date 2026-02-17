
import { create } from 'zustand';
import { AppState, UserProfile, DailyLog } from '../types';

export const useAppStore = create<AppState>((set) => ({
  user: null,
  logs: [],
  isAuthenticated: false,
  login: (user: UserProfile) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
  updateProfile: (profile) =>
    set((state) => ({
      user: state.user ? { ...state.user, ...profile } : null,
    })),
  addLog: (log: DailyLog) =>
    set((state) => ({ logs: [...state.logs, log] })),
}));

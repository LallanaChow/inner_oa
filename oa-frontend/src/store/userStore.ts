import { create } from 'zustand';
import type { User } from '../types';
import { authAPI } from '../api/auth';

interface UserState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;

  login: (account: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  fetchCurrentUser: () => Promise<void>;
  setUser: (user: User) => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: null,
  isAuthenticated: false,
  loading: false,

  login: async (account, password) => {
    set({ loading: true });
    try {
      const { data } = await authAPI.login(account, password);
      const { accessToken, refreshToken, user } = data.data!;
      localStorage.setItem('access_token', accessToken);
      localStorage.setItem('refresh_token', refreshToken);
      set({ user, isAuthenticated: true, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  logout: async () => {
    try {
      await authAPI.logout();
    } finally {
      localStorage.clear();
      set({ user: null, isAuthenticated: false });
    }
  },

  fetchCurrentUser: async () => {
    const token = localStorage.getItem('access_token');
    if (!token) return;

    set({ loading: true });
    try {
      const { data } = await authAPI.getCurrentUser();
      set({ user: data.data!, isAuthenticated: true, loading: false });
    } catch {
      localStorage.clear();
      set({ user: null, isAuthenticated: false, loading: false });
    }
  },

  setUser: (user) => set({ user, isAuthenticated: true }),
}));

import { create } from 'zustand';
import { ApiClient } from '../services/apiClient.js';

export const useAuthStore = create((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,

  setUser: (user) => set({ user, isAuthenticated: Boolean(user), isLoading: false, error: null }),

  fetchCurrentUser: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await ApiClient.get('/auth/me');
      const user = response?.data?.user || null;
      set({ user, isAuthenticated: Boolean(user), isLoading: false });
      return user;
    } catch {
      set({ user: null, isAuthenticated: false, isLoading: false });
      return null;
    }
  },

  login: async ({ email, password, portal = 'staff' }) => {
    set({ isLoading: true, error: null });
    try {
      const response = await ApiClient.post('/auth/login', { email, password, portal });
      const user = response?.data?.user;
      set({ user, isAuthenticated: true, isLoading: false, error: null });
      return user;
    } catch (err) {
      set({ isLoading: false, error: err.message || 'Login failed' });
      throw err;
    }
  },

  registerClient: async (data) => {
    set({ isLoading: true, error: null });
    try {
      const response = await ApiClient.post('/auth/register-client', data);
      set({ isLoading: false, error: null });
      return response.data;
    } catch (err) {
      set({ isLoading: false, error: err.message || 'Registration failed' });
      throw err;
    }
  },

  logout: async () => {
    try {
      await ApiClient.post('/auth/logout');
    } catch (err) {
      console.warn('Logout API error:', err);
    } finally {
      set({ user: null, isAuthenticated: false, isLoading: false, error: null });
    }
  },

  setRole: (globalRole) =>
    set((state) => ({
      user: state.user ? { ...state.user, globalRole } : null,
    })),

  switchWorkspaceType: (type) =>
    set((state) => ({
      user: state.user
        ? {
            ...state.user,
            userType: type,
            globalRole: type === 'CUSTOMER' ? 'CUSTOMER_OWNER' : 'SUPER_ADMIN',
          }
        : null,
    })),
}));

import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  setUser: (user) => set({ user, isAuthenticated: Boolean(user) }),
  setRole: (globalRole) =>
    set((state) => ({
      user: state.user ? { ...state.user, globalRole } : null,
    })),
  logout: () => set({ user: null, isAuthenticated: false }),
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

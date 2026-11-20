import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: {
    id: 'usr_dev_admin',
    firstName: 'Alex',
    lastName: 'Morgan',
    email: 'admin@pixzora.com',
    userType: 'INTERNAL', // 'INTERNAL' | 'CUSTOMER'
    globalRole: 'SUPER_ADMIN',
    organisationName: 'Pixzora HQ',
  },
  isAuthenticated: true,
  setUser: (user) => set({ user, isAuthenticated: Boolean(user) }),
  logout: () => set({ user: null, isAuthenticated: false }),
  switchWorkspaceType: (type) =>
    set((state) => ({
      user: state.user
        ? {
            ...state.user,
            userType: type,
            globalRole: type === 'CUSTOMER' ? 'CUSTOMER_OWNER' : 'SUPER_ADMIN',
            organisationName: type === 'CUSTOMER' ? 'Acme Global Corp' : 'Pixzora HQ',
          }
        : null,
    })),
}));

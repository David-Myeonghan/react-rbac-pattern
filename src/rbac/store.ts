import { create } from 'zustand';
import type { AuthState, Permission } from './types';
import { mockLogin } from '../mock/api';

export const useAuthStore = create<AuthState>((set) => ({
  status: 'idle',
  user: null,
  role: null,
  permissions: [],

  login: async (roleId: string) => {
    set({ status: 'loading' });
    try {
      const payload = await mockLogin(roleId);
      set({
        status: 'authenticated',
        user: payload.user,
        role: payload.role,
        permissions: payload.permissions,
      });
    } catch {
      set({ status: 'unauthenticated', user: null, role: null, permissions: [] });
    }
  },

  logout: () => {
    set({ status: 'unauthenticated', user: null, role: null, permissions: [] });
  },

  updatePermissions: (permissions: Permission[]) => {
    set({ permissions });
  },
}));

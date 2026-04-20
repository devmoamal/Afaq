import { create } from "zustand";

interface AuthState {
  token: string | null;
  adminUser: { id: number; email: string; name: string } | null;
  isAuthenticated: boolean;
  login: (token: string, adminUser: { id: number; email: string; name: string }) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  adminUser: null,
  isAuthenticated: false,
  login: (token, adminUser) => set({ token, adminUser, isAuthenticated: true }),
  logout: () => set({ token: null, adminUser: null, isAuthenticated: false }),
}));

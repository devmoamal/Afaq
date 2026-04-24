import { create } from "zustand";
import { persist } from "zustand/middleware";
import { AdminRole } from "@afaq/shared";

interface AuthState {
  token: string | null;
  adminUser: {
    id: number;
    email: string;
    name: string;
    role: AdminRole;
  } | null;
  isAuthenticated: boolean;
  login: (token: string, adminUser: AuthState["adminUser"]) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      adminUser: null,
      isAuthenticated: false,
      login: (token, adminUser) => set({ token, adminUser, isAuthenticated: true }),
      logout: () => set({ token: null, adminUser: null, isAuthenticated: false }),
    }),
    {
      name: "afaq-admin-auth",
    }
  )
);

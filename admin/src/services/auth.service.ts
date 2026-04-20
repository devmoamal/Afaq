import { api } from "@/lib/api";
import { useAuthStore } from "@/stores/auth.store";

type LoginPayload = { email: string; password: string };
type LoginResult = { token: string; admin: { id: number; email: string; name: string } };

export const authService = {
  login: (data: LoginPayload) => api.post<LoginResult>("/admin/login", data),
};

export { useAuthStore };

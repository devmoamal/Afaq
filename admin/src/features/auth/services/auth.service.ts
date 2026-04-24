import { api } from "@/lib/api";

export const authService = {
  login: (data: any) => api.post("auth/login", data),
  me: () => api.get("auth/me"),
};

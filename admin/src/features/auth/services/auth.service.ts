import { api } from "@/lib/api";
import { LoginPayload, LoginResult } from "../types";

export const authService = {
  login: (data: LoginPayload) => api.post<LoginResult>("login", data),
};

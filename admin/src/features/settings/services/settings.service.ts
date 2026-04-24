import { api } from "@/lib/api";

export const settingsService = {
  getSettings: () => api.get("settings"),
  updateSettings: (data: any) => api.patch("settings", data),
};

import { api } from "@/lib/api";
import { Settings, UpdateSettingsPayload } from "../types";

export const settingsService = {
  get: () => api.get<Settings>("settings"),
  update: (data: UpdateSettingsPayload) => api.patch<Settings>("settings", data),
};

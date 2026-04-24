import { api } from "@/lib/api";

export const analyticsService = {
  getStats: () => api.get("analytics/stats"),
};

import { api } from "@/lib/api";
import type { Flight } from "@afaq/shared";

export const flightService = {
  getAll: () => api.get<Flight[]>("/admin/flights"),
  getById: (id: number) => api.get<Flight>(`/admin/flights/${id}`),
  create: (data: { flightNumber: string; origin: string; destination: string; durationMinutes: number }) =>
    api.post<Flight>("/admin/flights", data),
  update: (id: number, data: Partial<{ flightNumber: string; origin: string; destination: string; durationMinutes: number }>) =>
    api.patch<Flight>(`/admin/flights/${id}`, data),
  delete: (id: number) => api.delete<void>(`/admin/flights/${id}`),
};

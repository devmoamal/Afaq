import { api } from "@/lib/api";
import type { Aircraft } from "@afaq/shared";

export const aircraftService = {
  getAll: () => api.get<Aircraft[]>("/admin/aircrafts"),
  getById: (id: number) => api.get<Aircraft>(`/admin/aircrafts/${id}`),
  create: (data: { model: string; totalSeats: number }) =>
    api.post<Aircraft>("/admin/aircrafts", data),
  update: (id: number, data: Partial<{ model: string; totalSeats: number }>) =>
    api.patch<Aircraft>(`/admin/aircrafts/${id}`, data),
  delete: (id: number) => api.delete<void>(`/admin/aircrafts/${id}`),
};

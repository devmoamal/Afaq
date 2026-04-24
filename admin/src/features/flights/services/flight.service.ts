import { api } from "@/lib/api";

export const flightService = {
  getAll: (page = 1, limit = 10, search = "", sortOrder = "desc", status = "") =>
    api.get(
      `flights?page=${page}&limit=${limit}&search=${search}&sortOrder=${sortOrder}&status=${status}`,
    ),
  create: (data: any) => api.post("flights", data),
  update: (id: number, data: any) => api.patch(`flights/${id}`, data),
  delete: (id: number) => api.delete(`flights/${id}`),
};

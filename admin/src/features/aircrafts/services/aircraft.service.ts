import { api } from "@/lib/api";

export const aircraftService = {
  getAll: (page = 1, limit = 10, search = "", sortOrder = "desc") =>
    api.get(`aircrafts?page=${page}&limit=${limit}&search=${search}&sortOrder=${sortOrder}`),
  create: (data: any) => api.post("aircrafts", data),
  update: (id: number, data: any) => api.patch(`aircrafts/${id}`, data),
  delete: (id: number) => api.delete(`aircrafts/${id}`),
};

import { api } from "@/lib/api";

export const routeService = {
  getAll: (page = 1, limit = 10, search = "", sortOrder = "desc") =>
    api.get(`routes?page=${page}&limit=${limit}&search=${search}&sortOrder=${sortOrder}`),
  create: (data: any) => api.post("routes", data),
  update: (id: number, data: any) => api.patch(`routes/${id}`, data),
  delete: (id: number) => api.delete(`routes/${id}`),
};

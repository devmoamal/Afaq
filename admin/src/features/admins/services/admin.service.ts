import { api } from "@/lib/api";

export const adminService = {
  getAll: (page = 1, limit = 10, search = "", sortOrder = "desc") =>
    api.get(`admins?page=${page}&limit=${limit}&search=${search}&sortOrder=${sortOrder}`),
  create: (data: any) => api.post("admins", data),
  update: ({ id, data }: { id: number; data: any }) => api.patch(`admins/${id}`, data),
  delete: (id: number) => api.delete(`admins/${id}`),
};

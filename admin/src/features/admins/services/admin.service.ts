import { api } from "@/lib/api";
import { Admin, CreateAdminPayload } from "../types";

export const adminService = {
  getAll: () => api.get<Admin[]>("admins"),
  create: (data: CreateAdminPayload) => api.post<Admin>("admins", data),
  update: (id: number, data: Partial<CreateAdminPayload>) => api.patch<Admin>(`admins/${id}`, data),
  delete: (id: number) => api.delete<void>(`admins/${id}`),
};

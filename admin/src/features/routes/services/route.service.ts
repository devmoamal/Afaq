import { api } from "@/lib/api";
import { Trip as Route, CreateTripPayload as CreateRoutePayload } from "../types";
import { PaginatedResponse } from "@/types/api";

export const routeService = {
  getAll: (page = 1, limit = 10, search = "", sortOrder = "desc") =>
    api.get<PaginatedResponse<Route>>(`routes?page=${page}&limit=${limit}&search=${search}&sortOrder=${sortOrder}`),
  create: (data: CreateRoutePayload) => api.post<Route>("routes", data),
  update: (id: number, data: CreateRoutePayload) => api.patch<Route>(`routes/${id}`, data),
  delete: (id: number) => api.delete(`routes/${id}`),
};

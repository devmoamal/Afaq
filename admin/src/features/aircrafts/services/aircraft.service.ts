import { api } from "@/lib/api";
import { Aircraft, CreateAircraftPayload } from "../types";
import { PaginatedResponse } from "@/types/api";

export const aircraftService = {
  getAll: (page = 1, limit = 10, search = "", sortOrder = "desc") =>
    api.get<PaginatedResponse<Aircraft>>(`aircrafts?page=${page}&limit=${limit}&search=${search}&sortOrder=${sortOrder}`),
  create: (data: CreateAircraftPayload) => api.post<Aircraft>("aircrafts", data),
  update: (id: number, data: CreateAircraftPayload) => api.patch<Aircraft>(`aircrafts/${id}`, data),
  delete: (id: number) => api.delete(`aircrafts/${id}`),
};

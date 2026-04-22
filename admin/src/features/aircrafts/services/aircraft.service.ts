import { api } from "@/lib/api";
import { Aircraft, CreateAircraftPayload } from "../types";

export const aircraftService = {
  getAll: () => api.get<Aircraft[]>("aircrafts"),
  getById: (id: number) => api.get<Aircraft>(`aircrafts/${id}`),
  create: (data: CreateAircraftPayload) => api.post<Aircraft>("aircrafts", data),
  update: (id: number, data: Partial<CreateAircraftPayload>) => api.patch<Aircraft>(`aircrafts/${id}`, data),
  delete: (id: number) => api.delete<void>(`aircrafts/${id}`),
};

import { api } from "@/lib/api";
import { FlightWithDetails, CreateFlightPayload } from "../types";

export const flightService = {
  getAll: () => api.get<FlightWithDetails[]>("flights"),
  getById: (id: number) => api.get<FlightWithDetails>(`flights/${id}`),
  create: (data: CreateFlightPayload) => api.post<FlightWithDetails>("flights", data),
  update: (id: number, data: Partial<CreateFlightPayload>) => api.patch<FlightWithDetails>(`flights/${id}`, data),
  delete: (id: number) => api.delete<void>(`flights/${id}`),
};

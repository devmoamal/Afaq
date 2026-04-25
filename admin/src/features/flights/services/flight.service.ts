import { api } from "@/lib/api";
import { FlightWithDetails, CreateFlightPayload } from "../types";
import { PaginatedResponse } from "@/types/api";

export const flightService = {
  getAll: (page = 1, limit = 10, search = "", sortOrder = "desc", status = "") =>
    api.get<PaginatedResponse<FlightWithDetails>>(
      `flights?page=${page}&limit=${limit}&search=${search}&sortOrder=${sortOrder}&status=${status}`,
    ),
  create: (data: CreateFlightPayload) => 
    api.post<FlightWithDetails>("flights", data),
  update: (id: number, data: CreateFlightPayload) => 
    api.patch<FlightWithDetails>(`flights/${id}`, data),
  delete: (id: number) => 
    api.delete(`flights/${id}`),
};

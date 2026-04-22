import { api } from "@/lib/api";
import { Trip, CreateTripPayload } from "../types";

export const tripService = {
  getAll: () => api.get<Trip[]>("trips"),
  getById: (id: number) => api.get<Trip>(`trips/${id}`),
  create: (data: CreateTripPayload) => api.post<Trip>("trips", data),
  update: (id: number, data: Partial<CreateTripPayload>) => api.patch<Trip>(`trips/${id}`, data),
  delete: (id: number) => api.delete<void>(`trips/${id}`),
};

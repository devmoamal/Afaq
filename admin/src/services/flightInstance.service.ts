import { api } from "@/lib/api";
import type { FlightInstanceWithDetails, FlightInstanceStatus } from "@afaq/shared";

type CreateFlightInstance = {
  flightId: number;
  aircraftId: number;
  departureTime: string;
  arrivalTime: string;
  price: number;
  availableSeats: number;
  status?: FlightInstanceStatus;
};

export const flightInstanceService = {
  getAll: () => api.get<FlightInstanceWithDetails[]>("/admin/flight-instances"),
  getById: (id: number) => api.get<FlightInstanceWithDetails>(`/admin/flight-instances/${id}`),
  create: (data: CreateFlightInstance) =>
    api.post<FlightInstanceWithDetails>("/admin/flight-instances", data),
  update: (id: number, data: Partial<CreateFlightInstance>) =>
    api.patch<FlightInstanceWithDetails>(`/admin/flight-instances/${id}`, data),
  delete: (id: number) => api.delete<void>(`/admin/flight-instances/${id}`),
};

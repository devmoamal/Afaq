import { api } from "@/lib/api";
import type { FlightInstanceWithDetails } from "@afaq/shared";

export const flightService = {
  search: (origin: string, destination: string, date: string) =>
    api.get<FlightInstanceWithDetails[]>(
      `/public/flights?origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&date=${date}`,
    ),
};

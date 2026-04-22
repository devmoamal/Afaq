import { api } from "@/lib/api";
import { PaginatedBookings } from "../types";

export const bookingService = {
  getAll: (page: number = 1, limit: number = 10) =>
    api.get<PaginatedBookings>(`bookings?page=${page}&limit=${limit}`),
};

import { api } from "@/lib/api";
import type { PaginatedResponse, Booking } from "@afaq/shared";

export const bookingService = {
  getAll: (page = 1, limit = 20) =>
    api.get<PaginatedResponse<Booking>>(`/admin/bookings?page=${page}&limit=${limit}`),
};

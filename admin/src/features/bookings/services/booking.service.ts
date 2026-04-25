import { api } from "@/lib/api";

export const bookingService = {
  getAll: (page = 1, limit = 10, search = "", sortOrder = "desc") =>
    api.get(`bookings?page=${page}&limit=${limit}&search=${search}&sortOrder=${sortOrder}`),
  getById: (id: number) => api.get(`bookings/${id}`),
  getTickets: (id: number) => api.get(`bookings/${id}/tickets`),
  create: (data: any) => api.post("bookings", data),
};

import { api } from "@/lib/api";
import { PaginatedTickets, Ticket } from "../types";

export const ticketService = {
  getAll: (page: number = 1, limit: number = 10) =>
    api.get<PaginatedTickets>(`tickets?page=${page}&limit=${limit}`),
  cancel: (id: number) => api.post<Ticket>(`tickets/${id}/cancel`),
};

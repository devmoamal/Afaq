import { api } from "@/lib/api";
import type { PaginatedResponse, Ticket } from "@afaq/shared";

export const ticketService = {
  getAll: (page = 1, limit = 20) =>
    api.get<PaginatedResponse<Ticket>>(`/admin/tickets?page=${page}&limit=${limit}`),
  cancel: (id: number) => api.patch<Ticket>(`/admin/tickets/${id}/cancel`, {}),
};

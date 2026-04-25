import { api } from "@/lib/api";

export const ticketService = {
  getAll: (page = 1, limit = 10, search = "", sortOrder = "desc", status = "") =>
    api.get(`tickets?page=${page}&limit=${limit}&search=${search}&sortOrder=${sortOrder}&status=${status}`),
  cancel: (id: number) => api.post(`tickets/${id}/cancel`),
};

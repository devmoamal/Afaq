import { ticketRepository } from "@/repositories/ticket.repository";
import { BadRequestError } from "@/lib/error";
import { ensureExists, paginateResponse } from "@/utils";

export const ticketService = {
  async getAll(
    page: number,
    limit: number,
    search?: string,
    sortOrder: "asc" | "desc" = "desc",
  ) {
    const { data, total } = await ticketRepository.findAll(
      page,
      limit,
      search,
      sortOrder,
    );
    return paginateResponse(data, total, page, limit);
  },

};

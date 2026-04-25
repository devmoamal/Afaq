import { ticketRepository } from "@/repositories/ticket.repository";
import { BadRequestError } from "@/lib/error";
import { ensureExists, paginateResponse } from "@/utils";

export const ticketService = {
  async getAll(
    page: number,
    limit: number,
    search?: string,
    sortOrder: "asc" | "desc" = "desc",
    status?: string,
  ) {
    const { data, total } = await ticketRepository.findAll(
      page,
      limit,
      search,
      sortOrder,
      status,
    );
    return paginateResponse(data, total, page, limit);
  },

  async cancel(id: number) {
    const ticket = await ticketRepository.findById(id);
    ensureExists(ticket, "Ticket", id);

    if (ticket!.status === "cancelled") {
      throw new BadRequestError("Ticket is already cancelled");
    }

    return ticketRepository.cancel(id);
  },
};

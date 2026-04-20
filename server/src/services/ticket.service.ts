import { ticketRepository } from "@/repositories/ticket.repository";
import { NotFoundError, BadRequestError } from "@/lib/error";

export const ticketService = {
  async getAll(page: number, limit: number) {
    const { data, total } = await ticketRepository.findAll(page, limit);
    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  },

  async cancel(id: number) {
    const ticket = await ticketRepository.findById(id);
    if (!ticket) throw new NotFoundError(`Ticket ${id} not found`);
    if (ticket.status === "cancelled") throw new BadRequestError("Ticket is already cancelled");

    return ticketRepository.cancel(id);
  },
};

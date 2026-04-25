import { useQuery } from "@tanstack/react-query";
import { ticketService } from "../services/ticket.service";

export const useTickets = (page = 1, limit = 10, search = "", sortOrder = "desc") => {
  return useQuery({
    queryKey: ["tickets", page, limit, search, sortOrder],
    queryFn: () => ticketService.getAll(page, limit, search, sortOrder),
  });
};

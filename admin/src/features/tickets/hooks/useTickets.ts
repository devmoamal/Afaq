import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ticketService } from "../services/ticket.service";
import { toast } from "sonner";

export const useTickets = (page = 1, limit = 10, search = "", sortOrder = "desc", status = "") => {
  return useQuery({
    queryKey: ["tickets", page, limit, search, sortOrder, status],
    queryFn: () => ticketService.getAll(page, limit, search, sortOrder, status),
  });
};

export const useCancelTicket = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ticketService.cancel,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tickets"] });
      toast.success("Ticket access revoked");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};

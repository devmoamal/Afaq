import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ticketService } from "../services/ticket.service";
import { toast } from "sonner";

export const useTickets = (page: number = 1, limit: number = 10) => {
  return useQuery({
    queryKey: ["tickets", page, limit],
    queryFn: () => ticketService.getAll(page, limit),
  });
};

export const useCancelTicket = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ticketService.cancel,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tickets"] });
      toast.success("Ticket cancelled successfully");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};

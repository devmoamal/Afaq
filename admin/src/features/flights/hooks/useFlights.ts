import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { flightService } from "../services/flight.service";
import { toast } from "sonner";

export const useFlights = (
  page = 1,
  limit = 10,
  search = "",
  sortOrder = "desc",
  status = "",
) => {
  return useQuery({
    queryKey: ["flights", page, limit, search, sortOrder, status],
    queryFn: () => flightService.getAll(page, limit, search, sortOrder, status),
  });
};

export const useCreateFlight = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => flightService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["flights"] });
      toast.success("Flight created");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};

export const useUpdateFlight = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) => flightService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["flights"] });
      toast.success("Flight updated");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};

export const useDeleteFlight = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: flightService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["flights"] });
      toast.success("Flight decommissioned");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};

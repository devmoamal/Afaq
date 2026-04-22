import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { flightService } from "../services/flight.service";
import { CreateFlightPayload } from "../types";
import { toast } from "sonner";

export const useFlights = () => {
  return useQuery({
    queryKey: ["flights"],
    queryFn: flightService.getAll,
  });
};

export const useCreateFlight = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: flightService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["flights"] });
      toast.success("Flight scheduled successfully");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};

export const useUpdateFlight = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<CreateFlightPayload> }) =>
      flightService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["flights"] });
      toast.success("Flight details updated");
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
      toast.success("Flight record deleted");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};

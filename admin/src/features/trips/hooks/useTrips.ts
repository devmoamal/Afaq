import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { tripService } from "../services/trip.service";
import { CreateTripPayload } from "../types";
import { toast } from "sonner";

export const useTrips = () => {
  return useQuery({
    queryKey: ["trips"],
    queryFn: tripService.getAll,
  });
};

export const useCreateTrip = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: tripService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["trips"] });
      toast.success("Trip route created");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};

export const useUpdateTrip = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<CreateTripPayload> }) =>
      tripService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["trips"] });
      toast.success("Trip route updated");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};

export const useDeleteTrip = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: tripService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["trips"] });
      toast.success("Trip route deleted");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { aircraftService } from "../services/aircraft.service";
import { CreateAircraftPayload } from "../types";
import { toast } from "sonner";

export const useAircrafts = () => {
  return useQuery({
    queryKey: ["aircrafts"],
    queryFn: aircraftService.getAll,
  });
};

export const useCreateAircraft = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: aircraftService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["aircrafts"] });
      toast.success("Aircraft added successfully");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};

export const useUpdateAircraft = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<CreateAircraftPayload> }) =>
      aircraftService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["aircrafts"] });
      toast.success("Aircraft updated successfully");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};

export const useDeleteAircraft = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: aircraftService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["aircrafts"] });
      toast.success("Aircraft deleted successfully");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};

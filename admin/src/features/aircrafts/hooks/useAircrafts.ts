import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { aircraftService } from "../services/aircraft.service";
import { toast } from "sonner";

export const useAircrafts = (page = 1, limit = 10, search = "", sortOrder = "desc") => {
  return useQuery({
    queryKey: ["aircrafts", page, limit, search, sortOrder],
    queryFn: () => aircraftService.getAll(page, limit, search, sortOrder),
  });
};

export const useCreateAircraft = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: aircraftService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["aircrafts"] });
      toast.success("Aircraft registered");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};

export const useUpdateAircraft = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) => aircraftService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["aircrafts"] });
      toast.success("Aircraft updated");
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
      toast.success("Aircraft decommissioned");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { routeService } from "../services/route.service";
import { toast } from "sonner";

export const useRoutes = (page = 1, limit = 10, search = "", sortOrder = "desc") => {
  return useQuery({
    queryKey: ["routes", page, limit, search, sortOrder],
    queryFn: () => routeService.getAll(page, limit, search, sortOrder),
  });
};

export const useCreateRoute = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => routeService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["routes"] });
      toast.success("Route created");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};

export const useUpdateRoute = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) => routeService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["routes"] });
      toast.success("Route updated");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};

export const useDeleteRoute = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: routeService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["routes"] });
      toast.success("Route protocol terminated");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { adminService } from "../services/admin.service";
import { toast } from "sonner";

export const useAdmins = () => {
  return useQuery({
    queryKey: ["admins"],
    queryFn: adminService.getAll,
  });
};

export const useCreateAdmin = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: adminService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admins"] });
      toast.success("Administrator commissioned");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};

export const useDeleteAdmin = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: adminService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admins"] });
      toast.success("Administrator decommissioned");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};

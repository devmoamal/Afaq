import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { adminService } from "../services/admin.service";
import { toast } from "sonner";

export const useAdmins = (page = 1, limit = 10, search = "", sortOrder = "desc") => {
  return useQuery({
    queryKey: ["admins", page, limit, search, sortOrder],
    queryFn: () => adminService.getAll(page, limit, search, sortOrder),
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

export const useUpdateAdmin = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: adminService.update,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admins"] });
      toast.success("Administrator record updated");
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

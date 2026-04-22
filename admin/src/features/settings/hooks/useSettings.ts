import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { settingsService } from "../services/settings.service";
import { toast } from "sonner";

export const useSettings = () => {
  return useQuery({
    queryKey: ["settings"],
    queryFn: settingsService.get,
  });
};

export const useUpdateSettings = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: settingsService.update,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["settings"] });
      toast.success("Global parameters updated");
    },
    onError: (error: Error) => toast.error(error.message),
  });
};

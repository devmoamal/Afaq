import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/ui/password-input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useUpdateAdmin } from "@/features/admins/hooks/useAdmins";
import { useModalStore } from "@/stores/modal.store";

const passwordSchema = z.object({
  password: z
    .string()
    .min(6, "Security credential must be at least 6 characters"),
});

export function UpdatePasswordForm({ admin }: { admin: any }) {
  const closeModal = useModalStore((state) => state.closeModal);
  const updateMutation = useUpdateAdmin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<any>({
    resolver: zodResolver(passwordSchema),
  });

  const onSubmit = (data: any) => {
    updateMutation.mutate(
      { id: admin.id, data },
      {
        onSuccess: () => {
          closeModal();
          toast.success("Change Password updated");
        },
        onError: (error: any) => toast.error(error.message),
      },
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-1.5">
        <Label className="text-[10px] font-bold text-zinc-500">
          New password
        </Label>
        <PasswordInput
          placeholder="••••••••"
          {...register("password")}
          className="bg-white border-zinc-200 h-9 rounded-md text-xs text-black"
        />
        {errors.password && (
          <p className="text-[10px] text-red-500 font-medium mt-1">
            {errors.password.message as string}
          </p>
        )}
      </div>

      <Button
        type="submit"
        disabled={updateMutation.isPending}
        className="w-full h-9 bg-accent-blue text-white hover:bg-accent-blue/90 font-bold text-[11px] rounded-lg active:scale-95 transition-all mt-2"
      >
        {updateMutation.isPending ? "Processing..." : "Update Password"}
      </Button>
    </form>
  );
}

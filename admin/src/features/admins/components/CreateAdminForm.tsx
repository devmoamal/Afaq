import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useCreateAdmin } from "@/features/admins/hooks/useAdmins";
import { useModalStore } from "@/stores/modal.store";

const adminSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email"),
  password: z
    .string()
    .min(6, "Security credential must be at least 6 characters"),
  role: z.enum(["Owner", "Admin", "Booker"]),
});

export function CreateAdminForm() {
  const closeModal = useModalStore((state) => state.closeModal);
  const createMutation = useCreateAdmin();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<any>({
    resolver: zodResolver(adminSchema),
    defaultValues: { role: "Admin" },
  });

  const onSubmit = (data: any) => {
    createMutation.mutate(data, {
      onSuccess: () => {
        closeModal();
        reset();
      },
      onError: (error: any) => toast.error(error.message),
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-1.5">
        <Label className="text-[10px] font-bold text-zinc-500 uppercase tracking-tight">
          Full name
        </Label>
        <Input
          placeholder="Afaq Commander"
          {...register("name")}
          className="bg-white border-zinc-200 h-9 rounded-md text-xs text-black"
        />
        {errors.name && (
          <p className="text-[10px] text-red-500 font-medium mt-1">
            {errors.name.message as string}
          </p>
        )}
      </div>
      <div className="space-y-1.5">
        <Label className="text-[10px] font-bold text-zinc-500 uppercase tracking-tight">
          Email address
        </Label>
        <Input
          placeholder="admin@afaq.com"
          {...register("email")}
          className="bg-white border-zinc-200 h-9 rounded-md text-xs text-black"
        />
        {errors.email && (
          <p className="text-[10px] text-red-500 font-medium mt-1">
            {errors.email.message as string}
          </p>
        )}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label className="text-[10px] font-bold text-zinc-500 uppercase tracking-tight">
            Password
          </Label>
          <PasswordInput
            placeholder="••••••••"
            {...register("password")}
            className="bg-white border-zinc-200 h-9 rounded-md text-xs text-black"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-[10px] font-bold text-zinc-500 uppercase tracking-tight">
            Role
          </Label>
          <select
            {...register("role")}
            className="w-full bg-white border border-zinc-200 h-9 rounded-md text-xs text-black px-2 outline-none appearance-none"
          >
            <option value="Owner">Owner</option>
            <option value="Admin">Admin</option>
            <option value="Booker">Booker</option>
          </select>
        </div>
      </div>
      {errors.password && (
        <p className="text-[10px] text-red-500 font-medium">
          {errors.password.message as string}
        </p>
      )}

      <Button
        type="submit"
        disabled={createMutation.isPending}
        className="w-full h-9 rounded-md bg-accent-blue text-white hover:bg-primary-dark mt-2 font-bold text-[10px] tracking-widest cursor-pointer"
      >
        {createMutation.isPending ? "Adding..." : "Create admin"}
      </Button>
    </form>
  );
}

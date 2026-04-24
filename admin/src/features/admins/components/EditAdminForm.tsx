import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useUpdateAdmin } from "@/features/admins/hooks/useAdmins";
import { useModalStore } from "@/stores/modal.store";

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email"),
  role: z.enum(["Owner", "Admin", "Booker"]),
});

export function EditAdminForm({ admin }: { admin: any }) {
  const closeModal = useModalStore((state) => state.closeModal);
  const updateMutation = useUpdateAdmin();

  const { register, handleSubmit } = useForm<any>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: admin.name,
      email: admin.email,
      role: admin.role,
    },
  });

  const onSubmit = (data: any) => {
    updateMutation.mutate(
      { id: admin.id, data },
      {
        onSuccess: () => {
          closeModal();
          toast.success("Identity updated");
        },
        onError: (error: any) => toast.error(error.message),
      },
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-1.5">
        <Label className="text-[10px] font-bold text-zinc-500">Full name</Label>
        <Input
          {...register("name")}
          className="bg-white border-zinc-200 h-9 rounded-md text-xs text-black"
        />
      </div>
      <div className="space-y-1.5">
        <Label className="text-[10px] font-bold text-zinc-500">
          Email address
        </Label>
        <Input
          {...register("email")}
          className="bg-white border-zinc-200 h-9 rounded-md text-xs text-black"
        />
      </div>
      <div className="space-y-1.5">
        <Label className="text-[10px] font-bold text-zinc-500">Role</Label>
        <select
          {...register("role")}
          className="w-full bg-white border border-zinc-200 h-9 rounded-md text-xs text-black px-2 outline-none appearance-none"
        >
          <option value="Owner">Owner</option>
          <option value="Admin">Admin</option>
          <option value="Booker">Booker</option>
        </select>
      </div>

      <Button
        type="submit"
        disabled={updateMutation.isPending}
        className="w-full h-9 rounded-md bg-accent-blue text-white hover:bg-primary-dark mt-2 font-bold text-[10px] tracking-widest cursor-pointer"
      >
        {updateMutation.isPending ? "Updating..." : "Save changes"}
      </Button>
    </form>
  );
}

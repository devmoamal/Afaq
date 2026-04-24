import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useDeleteAdmin } from "@/features/admins/hooks/useAdmins";
import { useModalStore } from "@/stores/modal.store";

export function DeleteAdminConfirm({ adminId }: { adminId: number }) {
  const closeModal = useModalStore((state) => state.closeModal);
  const deleteMutation = useDeleteAdmin();

  const handleConfirm = () => {
    deleteMutation.mutate(adminId, {
      onSuccess: () => {
        closeModal();
        toast.success("Identity purged");
      },
    });
  };

  return (
    <div className="p-1">
      <p className="text-[11px] text-zinc-400 font-medium mb-5 leading-relaxed">
        Confirming this action will revoke all system permissions for this identity.
      </p>

      <div className="flex gap-2">
        <Button
          variant="ghost"
          className="flex-1 h-8 rounded-md text-zinc-400 hover:text-black text-[10px] font-bold tracking-tight cursor-pointer"
          onClick={closeModal}
        >
          Cancel
        </Button>
        <Button
          className="flex-1 h-8 rounded-md bg-red-500 text-white hover:bg-red-600 text-[10px] font-bold tracking-tight cursor-pointer"
          onClick={handleConfirm}
          disabled={deleteMutation.isPending}
        >
          {deleteMutation.isPending ? "Purging..." : "Confirm delete"}
        </Button>
      </div>
    </div>
  );
}

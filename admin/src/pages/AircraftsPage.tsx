import { useState } from "react";
import { AircraftTable } from "@/features/aircrafts/components/AircraftTable";
import { AircraftForm } from "@/features/aircrafts/components/AircraftForm";
import {
  useCreateAircraft,
  useUpdateAircraft,
} from "@/features/aircrafts/hooks/useAircrafts";
import { Aircraft, CreateAircraftPayload } from "@/features/aircrafts/types";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function AircraftsPage() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingAircraft, setEditingAircraft] = useState<Aircraft | null>(null);

  const createMutation = useCreateAircraft();
  const updateMutation = useUpdateAircraft();

  const handleCreate = (data: CreateAircraftPayload) => {
    createMutation.mutate(data, {
      onSuccess: () => setIsCreateOpen(false),
    });
  };

  const handleUpdate = (data: CreateAircraftPayload) => {
    if (editingAircraft) {
      updateMutation.mutate(
        { id: editingAircraft.id, data },
        {
          onSuccess: () => setEditingAircraft(null),
        },
      );
    }
  };

  return (
    <div className="space-y-6 animate-fade-in px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-0.5">
          <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">
            Fleet
          </h1>
          <p className="text-xs text-zinc-500 font-medium">
            Strategic Asset Inventory • Logistics Hub
          </p>
        </div>

        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-1.5 rounded-md bg-zinc-950 text-white hover:bg-zinc-800 font-bold text-xs h-8 px-4 shadow-sm">
              <Plus size={14} /> Register Asset
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-sm bg-white border-zinc-200 p-0 overflow-hidden rounded-xl shadow-2xl">
            <DialogHeader className="p-4 border-b border-zinc-100">
              <DialogTitle className="text-sm font-bold text-zinc-900">
                Register New Aircraft
              </DialogTitle>
              <DialogDescription className="text-[11px] text-zinc-400 font-medium mt-0.5">
                Initialize new fleet entry into the inventory logs.
              </DialogDescription>
            </DialogHeader>
            <div className="p-4">
                <AircraftForm
                    onSubmit={handleCreate}
                    loading={createMutation.isPending}
                />
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <AircraftTable onEdit={setEditingAircraft} />

      <Dialog
        open={!!editingAircraft}
        onOpenChange={(open) => !open && setEditingAircraft(null)}
      >
        <DialogContent className="sm:max-w-sm bg-white border-zinc-200 p-0 overflow-hidden rounded-xl shadow-2xl">
          <DialogHeader className="p-4 border-b border-zinc-100">
            <DialogTitle className="text-sm font-bold text-zinc-900">
              Modify Asset Parameters
            </DialogTitle>
            <DialogDescription className="text-[11px] text-zinc-400 font-medium mt-0.5">
              Update specification logs for aircraft #{editingAircraft?.id}.
            </DialogDescription>
          </DialogHeader>
          <div className="p-4">
            {editingAircraft && (
                <AircraftForm
                initialValues={editingAircraft}
                onSubmit={handleUpdate}
                loading={updateMutation.isPending}
                />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

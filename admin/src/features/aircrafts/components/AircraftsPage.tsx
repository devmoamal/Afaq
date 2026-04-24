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
            Aircrafts
          </h1>
        </div>

        <div className="flex items-center gap-2"></div>
      </div>

      <AircraftTable
        onEdit={setEditingAircraft}
        actions={
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button
                size="sm"
                className="h-9 px-4 bg-accent-blue text-white hover:bg-accent-blue/90 font-bold text-[11px] gap-2 rounded-lg active:scale-95 transition-all"
              >
                <Plus size={14} /> Add Aircraft
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-sm bg-white border-zinc-200 p-0 overflow-hidden rounded-xl shadow-2xl">
              <DialogHeader className="p-4 border-b border-zinc-100">
                <DialogTitle className="text-sm font-bold text-zinc-900">
                  Add Aircraft
                </DialogTitle>
              </DialogHeader>
              <div className="p-4">
                <AircraftForm
                  onSubmit={handleCreate}
                  loading={createMutation.isPending}
                />
              </div>
            </DialogContent>
          </Dialog>
        }
      />

      <Dialog
        open={!!editingAircraft}
        onOpenChange={(open) => !open && setEditingAircraft(null)}
      >
        <DialogContent className="sm:max-w-sm bg-white border-zinc-200 p-0 overflow-hidden rounded-xl shadow-2xl">
          <DialogHeader className="p-4 border-b border-zinc-100">
            <DialogTitle className="text-sm font-bold text-zinc-900">
              Modify Aircraft Parameters
            </DialogTitle>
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

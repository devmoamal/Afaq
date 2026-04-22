import { useState } from "react";
import { TripTable } from "@/features/trips/components/TripTable";
import { TripForm } from "@/features/trips/components/TripForm";
import { useCreateTrip, useUpdateTrip } from "@/features/trips/hooks/useTrips";
import { Trip, CreateTripPayload } from "@/features/trips/types";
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

export function TripsPage() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingTrip, setEditingTrip] = useState<Trip | null>(null);

  const createMutation = useCreateTrip();
  const updateMutation = useUpdateTrip();

  const handleCreate = (data: CreateTripPayload) => {
    createMutation.mutate(data, {
      onSuccess: () => setIsCreateOpen(false)
    });
  };

  const handleUpdate = (data: CreateTripPayload) => {
    if (editingTrip) {
      updateMutation.mutate({ id: editingTrip.id, data }, {
        onSuccess: () => setEditingTrip(null)
      });
    }
  };

  return (
    <div className="space-y-6 animate-fade-in px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-0.5">
          <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">Vectors</h1>
          <p className="text-xs text-zinc-500 font-medium">
             Strategic Network • Logistics Expansion
          </p>
        </div>

        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button className="gap-1.5 rounded-md bg-zinc-950 text-white hover:bg-zinc-800 font-bold text-xs px-4 h-8 shadow-sm">
              <Plus size={14} /> Establish Vector
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-sm bg-white border-zinc-200 p-0 rounded-xl overflow-hidden shadow-2xl">
            <DialogHeader className="p-4 border-b border-zinc-100">
              <DialogTitle className="text-sm font-bold text-zinc-900">Establish New Vector</DialogTitle>
              <DialogDescription className="text-[11px] text-zinc-400 font-medium mt-0.5">
                 Define a new operational path between terminals.
              </DialogDescription>
            </DialogHeader>
            <div className="p-4">
                <TripForm 
                onSubmit={handleCreate} 
                loading={createMutation.isPending} 
                />
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <TripTable onEdit={setEditingTrip} />

      <Dialog open={!!editingTrip} onOpenChange={(open) => !open && setEditingTrip(null)}>
        <DialogContent className="sm:max-w-sm bg-white border-zinc-200 p-0 rounded-xl overflow-hidden shadow-2xl">
            <DialogHeader className="p-4 border-b border-zinc-100">
              <DialogTitle className="text-sm font-bold text-zinc-900">Modify Vector Route</DialogTitle>
              <DialogDescription className="text-[11px] text-zinc-400 font-medium mt-0.5">
                 Update route parameters for vector VECTOR-{editingTrip?.id}.
              </DialogDescription>
            </DialogHeader>
            <div className="p-4">
                {editingTrip && (
                <TripForm 
                    initialValues={editingTrip} 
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

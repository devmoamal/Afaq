import { useState } from "react";
import { FlightTable } from "@/features/flights/components/FlightTable";
import { FlightForm } from "@/features/flights/components/FlightForm";
import {
  useCreateFlight,
  useUpdateFlight,
} from "@/features/flights/hooks/useFlights";
import {
  FlightWithDetails,
  CreateFlightPayload,
} from "@/features/flights/types";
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
import { useAuthStore } from "@/features/auth/stores/auth.store";

export function FlightsPage() {
  const adminUser = useAuthStore((state) => state.adminUser);
  const canManage = adminUser?.role === "Owner" || adminUser?.role === "Admin";

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingFlight, setEditingFlight] = useState<FlightWithDetails | null>(
    null,
  );

  const createMutation = useCreateFlight();
  const updateMutation = useUpdateFlight();

  const handleCreate = (data: CreateFlightPayload) => {
    createMutation.mutate(data, {
      onSuccess: () => setIsCreateOpen(false),
    });
  };

  const handleUpdate = (data: CreateFlightPayload) => {
    if (editingFlight) {
      updateMutation.mutate(
        { id: editingFlight.flights.id, data },
        {
          onSuccess: () => setEditingFlight(null),
        },
      );
    }
  };

  return (
    <div className="space-y-6 animate-fade-in px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-0.5">
          <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">
            Flights
          </h1>
        </div>

        <div className="flex items-center gap-2"></div>
      </div>

      <FlightTable
        onEdit={setEditingFlight}
        actions={
          canManage && (
            <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
              <DialogTrigger asChild>
                <Button
                  size="sm"
                  className="h-9 px-4 bg-accent-blue text-white hover:bg-accent-blue/90 font-bold text-[11px] gap-2 rounded-lg active:scale-95 transition-all"
                >
                  <Plus size={14} /> Schedule Flight
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md bg-white border-zinc-200 p-0 rounded-xl shadow-2xl">
                <DialogHeader className="p-4 border-b border-zinc-100">
                  <DialogTitle className="text-sm font-bold text-zinc-900">
                    Schedule New Flight
                  </DialogTitle>
                </DialogHeader>
                <div className="p-4">
                  <FlightForm
                    onSubmit={handleCreate}
                    loading={createMutation.isPending}
                  />
                </div>
              </DialogContent>
            </Dialog>
          )
        }
      />

      <Dialog
        open={!!editingFlight}
        onOpenChange={(open) => !open && setEditingFlight(null)}
      >
        <DialogContent className="sm:max-w-md bg-white border-zinc-200 p-0 rounded-xl shadow-2xl">
          <DialogHeader className="p-4 border-b border-zinc-100">
            <DialogTitle className="text-sm font-bold text-zinc-900">
              Modify Dispatch Vector
            </DialogTitle>
            <DialogDescription className="text-[11px] text-zinc-400 font-medium mt-0.5">
              Update parameters for flight FL-{editingFlight?.flights.id}.
            </DialogDescription>
          </DialogHeader>
          <div className="p-4">
            {editingFlight && (
              <FlightForm
                initialValues={editingFlight}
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

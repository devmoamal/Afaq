import { useState } from "react";
import { BookingTable } from "@/features/bookings/components/BookingTable";
import { BookingForm } from "@/features/bookings/components/BookingForm";
import { useCreateBooking } from "@/features/bookings/hooks/useBookings";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Plus } from "lucide-react";

export function BookingsPage() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const createMutation = useCreateBooking();

  const handleCreate = (data: any) => {
    createMutation.mutate(data, {
      onSuccess: () => setIsCreateOpen(false),
    });
  };

  return (
    <div className="space-y-6 animate-fade-in px-4 py-8">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-0.5">
          <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">
            Bookings
          </h1>
        </div>

        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button
              size="sm"
              className="h-9 px-4 bg-accent-blue text-white hover:bg-accent-blue/90 font-bold text-[11px] gap-2 rounded-lg active:scale-95 transition-all"
            >
              <Plus size={14} /> Create Booking
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-2xl bg-white border-zinc-200 p-0 rounded-xl overflow-hidden shadow-2xl">
            <DialogHeader className="p-4 border-b border-zinc-100">
              <DialogTitle className="text-sm font-bold text-zinc-900">
                New Flight Reservation
              </DialogTitle>
            </DialogHeader>
            <div className="p-4">
              <BookingForm
                onSubmit={handleCreate}
                loading={createMutation.isPending}
              />
            </div>
          </DialogContent>
        </Dialog>
      </header>

      <BookingTable />
    </div>
  );
}

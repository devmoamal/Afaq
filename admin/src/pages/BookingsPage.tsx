import { BookingTable } from "@/features/bookings/components/BookingTable";

export function BookingsPage() {
  return (
    <div className="space-y-6 animate-fade-in px-4 py-8">
      <div className="space-y-0.5">
        <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">Manifest</h1>
        <p className="text-xs text-zinc-500 font-medium">
           Live Transaction Log • Global Reservation Register
        </p>
      </div>

      <BookingTable />
    </div>
  );
}

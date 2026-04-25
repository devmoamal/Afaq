import { BookingTable } from "@/features/bookings/components/BookingTable";

export function BookingsPage() {
  return (
    <div className="space-y-6 animate-fade-in px-4 py-8">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-0.5">
          <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">
            Bookings
          </h1>
        </div>
      </header>

      <BookingTable />
    </div>
  );
}

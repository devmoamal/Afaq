import { TicketTable } from "@/features/tickets/components/TicketTable";

export function TicketsPage() {
  return (
    <div className="space-y-6 animate-fade-in px-4 py-8">
      <div className="space-y-0.5">
        <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">
          Tickets
        </h1>
      </div>

      <TicketTable />
    </div>
  );
}

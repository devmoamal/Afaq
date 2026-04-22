import { TicketTable } from "@/features/tickets/components/TicketTable";

export function TicketsPage() {
  return (
    <div className="space-y-6 animate-fade-in px-4 py-8">
      <div className="space-y-0.5">
        <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">Inventory</h1>
        <p className="text-xs text-zinc-500 font-medium">
           Ticket Status Audit • Asset Lifecycle Register
        </p>
      </div>

      <TicketTable />
    </div>
  );
}

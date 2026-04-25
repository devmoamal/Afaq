import { useState } from "react";
import { useTickets } from "../hooks/useTickets";
import { Badge } from "@/components/ui/badge";

import { Printer, Plane, Wallet, Trash2, Pencil } from "lucide-react";
import { useAuthStore } from "@/features/auth/stores/auth.store";
import { cn } from "@/lib/utils";
import { Table, Column } from "@/components/Table";
import { useDebounce } from "@/hooks/useDebounce";
import { TicketPrintDialog } from "@/components/TicketPrintDialog";

export function TicketTable() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [viewingTicket, setViewingTicket] = useState<any>(null);
  const debouncedSearch = useDebounce(search, 300);

  const {
    data: rawData,
    isLoading,
    isFetching,
  } = useTickets(page, 10, debouncedSearch, sortOrder);
  const cancelMutation = { isPending: false, variables: null }; // Placeholder to avoid breaking logic if still referenced

  const adminUser = useAuthStore((state) => state.adminUser);
  const userRole = adminUser?.role || "Booker";
  const canManage = userRole === "Owner" || userRole === "Admin";

  const data = rawData as any;
  const tickets = data?.data;
  const totalPages = data?.totalPages || 1;

  const columns: Column<any>[] = [
    {
      header: "ID",
      accessor: (t) => (
        <span className="font-mono text-[10px] text-zinc-400 font-bold tracking-tighter">
          #{t.id}
        </span>
      ),
      className: "w-[100px]",
    },
    {
      header: "Seat",
      accessor: (t) => (
        <span className="font-bold text-[11px] text-black tracking-tight">
          {t.seatNumber ? `Seat ${t.seatNumber}` : "Pending"}
        </span>
      ),
    },
    {
      header: "Passenger",
      accessor: (t) => (
        <span className="font-bold text-[13px] text-black tracking-tight">
          {t.passengerName}
        </span>
      ),
    },
    {
      header: "Flight",
      accessor: (t) => (
        <div className="flex flex-col">
          <div className="flex items-center gap-1">
            <Plane size={11} className="text-zinc-400" />
            <span className="font-semibold text-[11px] text-zinc-800">
              FL-{t.flightId}
            </span>
          </div>
          <span className="text-[10px] font-medium text-zinc-400">
            {t.flight?.trip?.from} → {t.flight?.trip?.to}
          </span>
        </div>
      ),
    },
    {
      header: "Price",
      align: "right",
      accessor: (t) => (
        <div className="flex items-center justify-end gap-1 px-1.5 py-0.5 bg-zinc-50 border border-zinc-200 rounded text-zinc-900 w-fit ml-auto">
          <Wallet size={10} className="text-zinc-300" />
          <span className="text-[11px] font-bold tracking-tight">
            {Number(t.price).toLocaleString()}
          </span>
          <span className="text-[9px] font-medium text-zinc-400 ml-0.5 uppercase tracking-tighter">
            IQD
          </span>
        </div>
      ),
    },
    {
      header: "Created At",
      accessor: (t) => (
        <span className="text-[11px] font-bold text-black tracking-tight">
          {t.createdAt
            ? new Date(t.createdAt).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })
            : "—"}
        </span>
      ),
    },
    {
      header: "Actions",
      align: "right",
      accessor: (t) => (
        <div className="flex items-center justify-end gap-1">
          <button
            className="h-7 w-7 flex items-center justify-center text-zinc-400 hover:text-accent-blue hover:bg-blue-50 rounded transition-colors"
            onClick={() => setViewingTicket(t)}
          >
            <Printer size={13} />
          </button>

          {canManage && (
            <button className="h-7 w-7 flex items-center justify-center text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 rounded transition-colors">
              <Pencil size={12} />
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <>
      <Table
        columns={columns}
        data={tickets}
        isLoading={isLoading}
        isFetching={isFetching}
        emptyMessage="No tickets found"
        pagination={{
          page,
          totalPages,
          onPageChange: setPage,
        }}
        search={{
          value: search,
          onChange: (val) => {
            setSearch(val);
            setPage(1);
          },
          placeholder: "Search tickets...",
        }}
        sort={{
          order: sortOrder,
          onToggle: () => setSortOrder(sortOrder === "desc" ? "asc" : "desc"),
        }}
      />

      <TicketPrintDialog
        tickets={viewingTicket ? [viewingTicket] : []}
        open={!!viewingTicket}
        onClose={() => setViewingTicket(null)}
        title="Ticket Preview"
      />
    </>
  );
}

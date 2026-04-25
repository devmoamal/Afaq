import { useState } from "react";
import { createPortal } from "react-dom";
import { useTickets, useCancelTicket } from "../hooks/useTickets";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TicketStatus } from "../types";
import {
  Printer,
  Plane,
  Wallet,
  Ban,
  Trash2,
  Pencil,
  Filter,
} from "lucide-react";
import { useAuthStore } from "@/features/auth/stores/auth.store";
import { cn } from "@/lib/utils";
// import { toast } from "sonner";
import { Table, Column } from "@/components/Table";

import { useDebounce } from "@/hooks/useDebounce";

import { TicketPrintView } from "./TicketPrintView";
import { Dialog, DialogContent } from "@/components/ui/dialog";

const STATUS_VARIANTS: Record<TicketStatus, string> = {
  confirmed: "bg-emerald-50 text-emerald-600 border-emerald-100",
  awaiting: "bg-blue-50 text-blue-600 border-blue-100",
  cancelled: "bg-red-50 text-red-600 border-red-100",
};
export function TicketTable() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [viewingTicket, setViewingTicket] = useState<any>(null);
  const [isPrinting, setIsPrinting] = useState(false);
  const debouncedSearch = useDebounce(search, 300);

  const {
    data: rawData,
    isLoading,
    isFetching,
  } = useTickets(page, 10, debouncedSearch, sortOrder, statusFilter);
  const cancelMutation = useCancelTicket();
  const adminUser = useAuthStore((state) => state.adminUser);
  const userRole = adminUser?.role || "Booker";
  const canManage = userRole === "Owner" || userRole === "Admin";

  const data = rawData as any;

  const handlePrint = (ticket: any) => {
    setViewingTicket(ticket);
  };

  const executePrint = () => {
    setIsPrinting(true);
    requestAnimationFrame(() => {
      setTimeout(() => {
        window.print();
        setIsPrinting(false);
      }, 100);
    });
  };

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
        <div className="flex items-center justify-end gap-3">
          <div className="flex items-center gap-1 px-1.5 py-0.5 bg-zinc-50 border border-zinc-200 rounded text-zinc-900">
            <Wallet size={10} className="text-zinc-300" />
            <span className="text-[11px] font-bold tracking-tight">
              {Number(t.price).toLocaleString()} IQD
            </span>
            <span className="text-[9px] font-medium text-zinc-400 ml-0.5">
              /unit
            </span>
          </div>
          <Badge
            variant="outline"
            className={cn(
              "text-[9px] font-bold tracking-wider rounded-full h-5 px-2",
              (STATUS_VARIANTS as any)[t.status],
            )}
          >
            {t.status}
          </Badge>
          <div className="flex items-center gap-1 ml-2">
            <Button
              variant="ghost"
              size="sm"
              className="h-7 w-7 p-0 text-zinc-400 hover:text-accent-blue hover:bg-zinc-100 rounded"
              onClick={() => handlePrint(t)}
            >
              <Printer size={12} />
            </Button>

            {canManage && (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 w-7 p-0 text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 rounded"
                >
                  <Pencil size={12} />
                </Button>
                {t.status !== "cancelled" ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 w-7 p-0 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded"
                    onClick={() => {
                      if (confirm("Revoke this ticket?"))
                        cancelMutation.mutate(t.id);
                    }}
                    disabled={
                      cancelMutation.isPending &&
                      cancelMutation.variables === t.id
                    }
                  >
                    <Ban size={12} />
                  </Button>
                ) : (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 w-7 p-0 text-zinc-300 cursor-not-allowed"
                  >
                    <Trash2 size={12} />
                  </Button>
                )}
              </>
            )}
          </div>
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
        actions={
          <div className="relative group">
            <Filter
              size={14}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-400 group-hover:text-zinc-600 transition-colors pointer-events-none"
            />
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="h-9 pl-8 pr-3 bg-white border border-zinc-200 rounded-lg text-[11px] font-bold text-zinc-600 outline-none focus:ring-1 focus:ring-accent-blue focus:border-accent-blue transition-all appearance-none min-w-[120px] cursor-pointer hover:bg-zinc-50"
            >
              <option value="">All Statuses</option>
              <option value="confirmed">Confirmed</option>
              <option value="awaiting">Awaiting</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        }
      />

      <Dialog
        open={!!viewingTicket}
        onOpenChange={(open) => !open && setViewingTicket(null)}
      >
        <DialogContent className="max-w-md bg-white border-none p-0 overflow-hidden shadow-2xl">
          <div className="p-10 bg-white flex flex-col items-center gap-6 overflow-y-auto max-h-[90vh]">
            {viewingTicket && <TicketPrintView ticket={viewingTicket} />}
            <Button
              className="w-full h-12 bg-accent-blue text-white hover:bg-accent-blue/90 font-bold text-xs gap-2 rounded-xl active:scale-95 transition-all shadow-lg"
              onClick={executePrint}
            >
              <Printer size={16} /> Print This Ticket
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Print Portal */}
      {isPrinting &&
        viewingTicket &&
        createPortal(
          <div id="ticket-print-root">
            <TicketPrintView ticket={viewingTicket} />
          </div>,
          document.body,
        )}
    </>
  );
}

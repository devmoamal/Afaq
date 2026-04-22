import { useState } from "react";
import { useTickets, useCancelTicket } from "../hooks/useTickets";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TicketStatus } from "../types";
import { ChevronLeft, ChevronRight, Plane, Wallet, Ban, Trash2, Pencil } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const STATUS_VARIANTS: Record<TicketStatus, string> = {
  confirmed: "bg-emerald-50 text-emerald-600 border-emerald-100",
  pending: "bg-amber-50 text-amber-600 border-amber-100",
  cancelled: "bg-red-50 text-red-600 border-red-100",
};

export function TicketTable() {
  const { data: rawData, isLoading } = useTickets();

  if (isLoading) {
    return (
      <div className="rounded-lg border border-zinc-100 bg-white overflow-hidden">
        <div className="h-40 flex items-center justify-center text-zinc-400 font-medium text-xs animate-pulse tracking-widest uppercase">
            Loading...
        </div>
      </div>
    );
  }

  const data = (rawData as any);

  if (!data?.data?.length) {
    return (
      <div className="p-16 text-center rounded-lg border border-dashed border-zinc-200 bg-zinc-50/20">
        <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
            No tickets found
        </p>
      </div>
    );
  }

  return (
    <div className="border-t border-zinc-100 bg-white overflow-hidden relative">
      <Table>
          <TableHeader className="bg-transparent">
            <TableRow className="hover:bg-transparent border-none h-10">
              <TableHead className="w-[100px] pl-4 text-[11px] font-bold uppercase tracking-widest text-zinc-400">ID</TableHead>
              <TableHead className="text-[11px] font-bold uppercase tracking-widest text-black">Seat</TableHead>
              <TableHead className="text-[11px] font-bold uppercase tracking-widest text-black">Passenger</TableHead>
              <TableHead className="text-[11px] font-bold uppercase tracking-widest text-black">Flight</TableHead>
              <TableHead className="text-right pr-4 text-[11px] font-bold uppercase tracking-widest text-black">Price</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.data.map((ticket: any) => (
              <TableRow key={ticket.id} className="hover:bg-zinc-50 border-zinc-100 h-14">
                <TableCell className="pl-4">
                    <div className="flex flex-col">
                            {t.seatNumber ? `Seat ${t.seatNumber}` : "Pending Seat"}
                        </span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-1">
                        <Plane size={11} className="text-zinc-400" />
                        <span className="font-semibold text-[11px] text-zinc-800">FL-{t.id}</span>
                    </div>
                    <span className="text-[10px] font-medium text-zinc-400">
                        {t.trips?.origin} → {t.trips?.destination}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                    <div className="flex items-center gap-1 px-1.5 py-0.5 bg-zinc-50 border border-zinc-200 rounded text-zinc-900">
                        <Wallet size={10} className="text-zinc-300" />
                        <span className="text-[11px] font-bold tracking-tight">${t.price.toLocaleString()}</span>
                    </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={cn("text-[9px] font-bold uppercase tracking-wider rounded-full h-5 px-2", (STATUS_VARIANTS as any)[t.status])}>
                    {t.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right pr-2">
                    <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 rounded">
                            <Pencil size={12} />
                        </Button>
                        {t.status !== "cancelled" ? (
                            <Button 
                                variant="ghost" 
                                size="sm" 
                                className="h-7 w-7 p-0 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded"
                                onClick={() => {
                                    if (confirm("Revoke this ticket?")) cancelMutation.mutate(t.id);
                                }}
                                disabled={cancelMutation.isPending && cancelMutation.variables === t.id}
                            >
                                <Ban size={12} />
                            </Button>
                        ) : (
                            <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-zinc-300 cursor-not-allowed">
                                <Trash2 size={12} />
                            </Button>
                        )}
                    </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between px-2 pt-2">
        <p className="text-[11px] font-medium text-zinc-400">
          Page {page} of {totalPages}
        </p>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="h-7 px-3 rounded-md bg-white border-zinc-200 hover:bg-zinc-50 text-[11px] font-semibold gap-1"
          >
            <ChevronLeft size={12} className="opacity-40" /> Back
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="h-7 px-3 rounded-md bg-white border-zinc-200 hover:bg-zinc-50 text-[11px] font-semibold gap-1"
          >
            Next <ChevronRight size={12} className="opacity-40" />
          </Button>
        </div>
      </div>
    </div>
  );
}

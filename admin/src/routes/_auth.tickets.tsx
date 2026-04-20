// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ticketService } from "@/services/ticket.service";
import { useState } from "react";
import { toast } from "sonner";
import { ChevronLeft, ChevronRight, Ban } from "lucide-react";

export const Route = createFileRoute("/_auth/tickets")({ component: TicketsPage });

function TicketsPage() {
  const [page, setPage] = useState(1);
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["tickets", page], queryFn: () => ticketService.getAll(page, 20) });

  const cancelMut = useMutation({
    mutationFn: ticketService.cancel,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["tickets"] }); toast.success("Ticket cancelled"); },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-white">Tickets</h1>
        <p className="text-slate-400 text-sm">Manage issued tickets {data ? `— ${data.total} total` : ""}</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-x-auto">
        <table className="w-full text-sm whitespace-nowrap">
          <thead>
            <tr className="border-b border-slate-800">
              {["#", "Passenger", "Seat", "Price", "Status", "Actions"].map((h) => (
                <th key={h} className={`px-4 py-3 text-slate-400 font-medium ${h === "Actions" ? "text-right" : "text-left"}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading && <tr><td colSpan={6} className="text-center text-slate-500 py-8">Loading…</td></tr>}
            {!isLoading && !data?.data.length && <tr><td colSpan={6} className="text-center text-slate-500 py-8">No tickets yet</td></tr>}
            {data?.data.map((t) => (
              <tr key={t.id} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition">
                <td className="px-4 py-3 text-slate-400">#{t.id}</td>
                <td className="px-4 py-3 text-white">{t.passengerName}</td>
                <td className="px-4 py-3 text-slate-300">{t.seatNumber ?? "—"}</td>
                <td className="px-4 py-3 text-slate-300">${t.price}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${t.status === "confirmed" ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"}`}>
                    {t.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end">
                    {t.status === "confirmed" && (
                      <button
                        onClick={() => cancelMut.mutate(t.id)}
                        disabled={cancelMut.isPending}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 border border-red-500/20 transition disabled:opacity-50"
                      >
                        <Ban size={12} /> Cancel
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {data && data.totalPages > 1 && (
        <div className="flex items-center justify-end gap-3">
          <span className="text-slate-400 text-sm">Page {page} of {data.totalPages}</span>
          <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white disabled:opacity-40 transition"><ChevronLeft size={16} /></button>
          <button onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))} disabled={page === data.totalPages} className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white disabled:opacity-40 transition"><ChevronRight size={16} /></button>
        </div>
      )}
    </div>
  );
}

// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { bookingService } from "@/services/booking.service";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/_auth/bookings")({ component: BookingsPage });

function BookingsPage() {
  const [page, setPage] = useState(1);
  const { data, isLoading } = useQuery({
    queryKey: ["bookings", page],
    queryFn: () => bookingService.getAll(page, 20),
  });

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-white">Bookings</h1>
        <p className="text-slate-400 text-sm">All customer bookings {data ? `— ${data.total} total` : ""}</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-800">
              {["Reference", "Customer", "Email", "Phone", "Date"].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-slate-400 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading && <tr><td colSpan={5} className="text-center text-slate-500 py-8">Loading…</td></tr>}
            {!isLoading && !data?.data.length && <tr><td colSpan={5} className="text-center text-slate-500 py-8">No bookings yet</td></tr>}
            {data?.data.map((b) => (
              <tr key={b.id} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition">
                <td className="px-4 py-3 font-mono font-bold text-blue-400">{b.reference}</td>
                <td className="px-4 py-3 text-white">{b.customerName}</td>
                <td className="px-4 py-3 text-slate-300">{b.customerEmail}</td>
                <td className="px-4 py-3 text-slate-300">{b.customerPhone}</td>
                <td className="px-4 py-3 text-slate-400">{new Date(b.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {data && data.totalPages > 1 && (
        <div className="flex items-center justify-end gap-3">
          <span className="text-slate-400 text-sm">Page {page} of {data.totalPages}</span>
          <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white disabled:opacity-40 transition">
            <ChevronLeft size={16} />
          </button>
          <button onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))} disabled={page === data.totalPages} className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white disabled:opacity-40 transition">
            <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}

// @ts-nocheck
import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { CheckCircle } from "lucide-react";

export const Route = createFileRoute("/confirmation")({
  validateSearch: z.object({ reference: z.string(), name: z.string() }),
  component: ConfirmationPage,
});

function ConfirmationPage() {
  const { reference, name } = Route.useSearch();

  return (
    <div className="max-w-lg mx-auto px-4 py-20 text-center space-y-6">
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-500/20 border border-emerald-500/30 animate-bounce">
        <CheckCircle size={40} className="text-emerald-400" />
      </div>

      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-white">Booking Confirmed!</h1>
        <p className="text-slate-400">Thank you, {name}. Your booking is confirmed.</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-1">
        <p className="text-slate-400 text-sm">Booking Reference</p>
        <p className="text-4xl font-mono font-bold text-blue-400 tracking-widest">{reference}</p>
        <p className="text-slate-500 text-xs mt-2">Save this reference to manage your booking</p>
      </div>

      <Link to="/" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition">
        ✈️ Book another flight
      </Link>
    </div>
  );
}

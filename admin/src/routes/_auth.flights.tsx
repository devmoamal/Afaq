// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { flightService } from "@/services/flight.service";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import type { Flight } from "@afaq/shared";
import { Plus, Pencil, Trash2 } from "lucide-react";

export const Route = createFileRoute("/_auth/flights")({ component: FlightsPage });

const schema = z.object({
  flightNumber: z.string().min(1),
  origin: z.string().min(1),
  destination: z.string().min(1),
  durationMinutes: z.coerce.number().int().positive(),
});
type FormData = z.infer<typeof schema>;

function Modal({ open, onClose, children }: { open: boolean; onClose: () => void; children: React.ReactNode }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 w-full max-w-md shadow-2xl">
        {children}
        <button onClick={onClose} className="mt-4 w-full py-2.5 rounded-xl border border-slate-700 text-slate-400 hover:text-white transition text-sm">Cancel</button>
      </div>
    </div>
  );
}

function FlightForm({ value, onSubmit, loading }: { value?: Flight; onSubmit: (d: FormData) => void; loading: boolean }) {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: value ?? {},
  });
  const field = (label: string, name: keyof FormData, type = "text", placeholder = "") => (
    <div>
      <label className="block text-sm text-slate-300 mb-1">{label}</label>
      <input {...register(name)} type={type} placeholder={placeholder} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
      {errors[name] && <p className="text-red-400 text-xs mt-1">{errors[name]?.message}</p>}
    </div>
  );
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {field("Flight Number", "flightNumber", "text", "AF101")}
      {field("Origin", "origin", "text", "Cairo")}
      {field("Destination", "destination", "text", "Dubai")}
      {field("Duration (minutes)", "durationMinutes", "number", "180")}
      <button type="submit" disabled={loading} className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium transition disabled:opacity-50">
        {loading ? "Saving…" : value ? "Update" : "Create"}
      </button>
    </form>
  );
}

function FlightsPage() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["flights"], queryFn: flightService.getAll });
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<Flight | null>(null);

  const createMut = useMutation({ mutationFn: flightService.create, onSuccess: () => { qc.invalidateQueries({ queryKey: ["flights"] }); setCreating(false); toast.success("Flight created"); }, onError: (e: Error) => toast.error(e.message) });
  const updateMut = useMutation({ mutationFn: ({ id, data }: { id: number; data: FormData }) => flightService.update(id, data), onSuccess: () => { qc.invalidateQueries({ queryKey: ["flights"] }); setEditing(null); toast.success("Flight updated"); }, onError: (e: Error) => toast.error(e.message) });
  const deleteMut = useMutation({ mutationFn: flightService.delete, onSuccess: () => { qc.invalidateQueries({ queryKey: ["flights"] }); toast.success("Flight deleted"); }, onError: (e: Error) => toast.error(e.message) });

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div><h1 className="text-xl font-bold text-white">Flights</h1><p className="text-slate-400 text-sm">Manage flight routes</p></div>
        <button onClick={() => setCreating(true)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition"><Plus size={16} /> Add Flight</button>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-800">
              {["#", "Flight No.", "Origin", "Destination", "Duration", "Actions"].map((h) => (
                <th key={h} className={`px-4 py-3 text-slate-400 font-medium ${h === "Actions" ? "text-right" : "text-left"}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading && <tr><td colSpan={6} className="text-center text-slate-500 py-8">Loading…</td></tr>}
            {!isLoading && !data?.length && <tr><td colSpan={6} className="text-center text-slate-500 py-8">No flights yet</td></tr>}
            {data?.map((f) => (
              <tr key={f.id} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition">
                <td className="px-4 py-3 text-slate-400">#{f.id}</td>
                <td className="px-4 py-3 text-white font-mono font-medium">{f.flightNumber}</td>
                <td className="px-4 py-3 text-slate-300">{f.origin}</td>
                <td className="px-4 py-3 text-slate-300">{f.destination}</td>
                <td className="px-4 py-3 text-slate-300">{f.durationMinutes}m</td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => setEditing(f)} className="p-1.5 rounded-lg text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 transition"><Pencil size={15} /></button>
                    <button onClick={() => deleteMut.mutate(f.id)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition"><Trash2 size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Modal open={creating} onClose={() => setCreating(false)}>
        <h3 className="text-lg font-semibold text-white mb-4">New Flight</h3>
        <FlightForm onSubmit={(d) => createMut.mutate(d)} loading={createMut.isPending} />
      </Modal>
      <Modal open={!!editing} onClose={() => setEditing(null)}>
        <h3 className="text-lg font-semibold text-white mb-4">Edit Flight</h3>
        {editing && <FlightForm value={editing} onSubmit={(d) => updateMut.mutate({ id: editing.id, data: d })} loading={updateMut.isPending} />}
      </Modal>
    </div>
  );
}

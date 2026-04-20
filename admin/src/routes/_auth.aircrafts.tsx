// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { aircraftService } from "@/services/aircraft.service";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import type { Aircraft } from "@afaq/shared";
import { Plus, Pencil, Trash2 } from "lucide-react";

export const Route = createFileRoute("/_auth/aircrafts")({ component: AircraftsPage });

const schema = z.object({
  model: z.string().min(1, "Model is required"),
  totalSeats: z.coerce.number().int().positive("Must be positive"),
});
type FormData = z.infer<typeof schema>;

function Modal({ open, onClose, children }: { open: boolean; onClose: () => void; children: React.ReactNode }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 w-full max-w-md shadow-2xl">
        {children}
        <button onClick={onClose} className="mt-4 w-full py-2.5 rounded-xl border border-slate-700 text-slate-400 hover:text-white transition text-sm">
          Cancel
        </button>
      </div>
    </div>
  );
}

function AircraftForm({ value, onSubmit, loading }: { value?: Aircraft; onSubmit: (d: FormData) => void; loading: boolean }) {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: value ?? {},
  });
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="block text-sm text-slate-300 mb-1">Model</label>
        <input {...register("model")} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Boeing 737" />
        {errors.model && <p className="text-red-400 text-xs mt-1">{errors.model.message}</p>}
      </div>
      <div>
        <label className="block text-sm text-slate-300 mb-1">Total Seats</label>
        <input {...register("totalSeats")} type="number" className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="180" />
        {errors.totalSeats && <p className="text-red-400 text-xs mt-1">{errors.totalSeats.message}</p>}
      </div>
      <button type="submit" disabled={loading} className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium transition disabled:opacity-50">
        {loading ? "Saving…" : value ? "Update" : "Create"}
      </button>
    </form>
  );
}

function AircraftsPage() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["aircrafts"], queryFn: aircraftService.getAll });
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<Aircraft | null>(null);

  const createMut = useMutation({
    mutationFn: aircraftService.create,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["aircrafts"] }); setCreating(false); toast.success("Aircraft created"); },
    onError: (e: Error) => toast.error(e.message),
  });
  const updateMut = useMutation({
    mutationFn: ({ id, data }: { id: number; data: FormData }) => aircraftService.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["aircrafts"] }); setEditing(null); toast.success("Aircraft updated"); },
    onError: (e: Error) => toast.error(e.message),
  });
  const deleteMut = useMutation({
    mutationFn: aircraftService.delete,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["aircrafts"] }); toast.success("Aircraft deleted"); },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div><h1 className="text-xl font-bold text-white">Aircrafts</h1><p className="text-slate-400 text-sm">Manage your fleet</p></div>
        <button onClick={() => setCreating(true)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition">
          <Plus size={16} /> Add Aircraft
        </button>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-800">
              <th className="text-left px-4 py-3 text-slate-400 font-medium">ID</th>
              <th className="text-left px-4 py-3 text-slate-400 font-medium">Model</th>
              <th className="text-left px-4 py-3 text-slate-400 font-medium">Total Seats</th>
              <th className="text-right px-4 py-3 text-slate-400 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr><td colSpan={4} className="text-center text-slate-500 py-8">Loading…</td></tr>
            )}
            {!isLoading && !data?.length && (
              <tr><td colSpan={4} className="text-center text-slate-500 py-8">No aircrafts yet</td></tr>
            )}
            {data?.map((a) => (
              <tr key={a.id} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition">
                <td className="px-4 py-3 text-slate-400">#{a.id}</td>
                <td className="px-4 py-3 text-white font-medium">{a.model}</td>
                <td className="px-4 py-3 text-slate-300">{a.totalSeats}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => setEditing(a)} className="p-1.5 rounded-lg text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 transition"><Pencil size={15} /></button>
                    <button onClick={() => deleteMut.mutate(a.id)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition"><Trash2 size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={creating} onClose={() => setCreating(false)}>
        <h3 className="text-lg font-semibold text-white mb-4">New Aircraft</h3>
        <AircraftForm onSubmit={(d) => createMut.mutate(d)} loading={createMut.isPending} />
      </Modal>

      <Modal open={!!editing} onClose={() => setEditing(null)}>
        <h3 className="text-lg font-semibold text-white mb-4">Edit Aircraft</h3>
        {editing && <AircraftForm value={editing} onSubmit={(d) => updateMut.mutate({ id: editing.id, data: d })} loading={updateMut.isPending} />}
      </Modal>
    </div>
  );
}

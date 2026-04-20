// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { flightInstanceService } from "@/services/flightInstance.service";
import { flightService } from "@/services/flight.service";
import { aircraftService } from "@/services/aircraft.service";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Plus, Pencil, Trash2 } from "lucide-react";
import type { FlightInstanceStatus } from "@afaq/shared";

export const Route = createFileRoute("/_auth/flight-instances")({ component: FlightInstancesPage });

const schema = z.object({
  flightId: z.coerce.number().int().positive(),
  aircraftId: z.coerce.number().int().positive(),
  departureTime: z.string().min(1),
  arrivalTime: z.string().min(1),
  price: z.coerce.number().positive(),
  availableSeats: z.coerce.number().int().nonnegative(),
  status: z.enum(["scheduled", "delayed", "cancelled"]).default("scheduled"),
});
type FormData = z.infer<typeof schema>;

const STATUS_BADGE: Record<FlightInstanceStatus, string> = {
  scheduled: "bg-emerald-500/20 text-emerald-400",
  delayed: "bg-amber-500/20 text-amber-400",
  cancelled: "bg-red-500/20 text-red-400",
};

function Modal({ open, onClose, children }: { open: boolean; onClose: () => void; children: React.ReactNode }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 w-full max-w-lg shadow-2xl max-h-screen overflow-y-auto">
        {children}
        <button onClick={onClose} className="mt-4 w-full py-2.5 rounded-xl border border-slate-700 text-slate-400 hover:text-white transition text-sm">Cancel</button>
      </div>
    </div>
  );
}

function InstanceForm({ onSubmit, loading, defaultValues }: { onSubmit: (d: FormData) => void; loading: boolean; defaultValues?: Partial<FormData> }) {
  const { data: flights } = useQuery({ queryKey: ["flights"], queryFn: flightService.getAll });
  const { data: aircrafts } = useQuery({ queryKey: ["aircrafts"], queryFn: aircraftService.getAll });
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema), defaultValues });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-slate-300 mb-1">Flight</label>
          <select {...register("flightId")} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">Select flight</option>
            {flights?.map((f) => <option key={f.id} value={f.id}>{f.flightNumber} — {f.origin} → {f.destination}</option>)}
          </select>
          {errors.flightId && <p className="text-red-400 text-xs mt-1">Required</p>}
        </div>
        <div>
          <label className="block text-sm text-slate-300 mb-1">Aircraft</label>
          <select {...register("aircraftId")} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">Select aircraft</option>
            {aircrafts?.map((a) => <option key={a.id} value={a.id}>{a.model}</option>)}
          </select>
          {errors.aircraftId && <p className="text-red-400 text-xs mt-1">Required</p>}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-slate-300 mb-1">Departure</label>
          <input {...register("departureTime")} type="datetime-local" className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label className="block text-sm text-slate-300 mb-1">Arrival</label>
          <input {...register("arrivalTime")} type="datetime-local" className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-slate-300 mb-1">Price ($)</label>
          <input {...register("price")} type="number" step="0.01" className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="299.99" />
          {errors.price && <p className="text-red-400 text-xs mt-1">{errors.price.message}</p>}
        </div>
        <div>
          <label className="block text-sm text-slate-300 mb-1">Available Seats</label>
          <input {...register("availableSeats")} type="number" className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="150" />
        </div>
      </div>
      <div>
        <label className="block text-sm text-slate-300 mb-1">Status</label>
        <select {...register("status")} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="scheduled">Scheduled</option>
          <option value="delayed">Delayed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>
      <button type="submit" disabled={loading} className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium transition disabled:opacity-50">
        {loading ? "Saving…" : "Save"}
      </button>
    </form>
  );
}

function FlightInstancesPage() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["flight-instances"], queryFn: flightInstanceService.getAll });
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<(typeof data)[0] | null>(null);

  const prep = (d: FormData) => ({
    ...d,
    departureTime: new Date(d.departureTime).toISOString(),
    arrivalTime: new Date(d.arrivalTime).toISOString(),
  });

  const createMut = useMutation({ mutationFn: (d: FormData) => flightInstanceService.create(prep(d) as any), onSuccess: () => { qc.invalidateQueries({ queryKey: ["flight-instances"] }); setCreating(false); toast.success("Schedule created"); }, onError: (e: Error) => toast.error(e.message) });
  const updateMut = useMutation({ mutationFn: ({ id, data }: { id: number; data: FormData }) => flightInstanceService.update(id, prep(data) as any), onSuccess: () => { qc.invalidateQueries({ queryKey: ["flight-instances"] }); setEditing(null); toast.success("Schedule updated"); }, onError: (e: Error) => toast.error(e.message) });
  const deleteMut = useMutation({ mutationFn: flightInstanceService.delete, onSuccess: () => { qc.invalidateQueries({ queryKey: ["flight-instances"] }); toast.success("Schedule deleted"); }, onError: (e: Error) => toast.error(e.message) });

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div><h1 className="text-xl font-bold text-white">Schedules</h1><p className="text-slate-400 text-sm">Flight instances</p></div>
        <button onClick={() => setCreating(true)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition"><Plus size={16} /> Add Schedule</button>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-x-auto">
        <table className="w-full text-sm whitespace-nowrap">
          <thead>
            <tr className="border-b border-slate-800">
              {["#", "Flight", "Aircraft", "Departure", "Arrival", "Price", "Seats", "Status", "Actions"].map((h) => (
                <th key={h} className={`px-4 py-3 text-slate-400 font-medium ${h === "Actions" ? "text-right" : "text-left"}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading && <tr><td colSpan={9} className="text-center text-slate-500 py-8">Loading…</td></tr>}
            {!isLoading && !data?.length && <tr><td colSpan={9} className="text-center text-slate-500 py-8">No schedules yet</td></tr>}
            {data?.map((row) => {
              const fi = row.flight_instances;
              const fl = row.flights;
              const ac = row.aircrafts;
              return (
                <tr key={fi.id} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition">
                  <td className="px-4 py-3 text-slate-400">#{fi.id}</td>
                  <td className="px-4 py-3 text-white font-medium">{fl?.flightNumber ?? "—"}</td>
                  <td className="px-4 py-3 text-slate-300">{ac?.model ?? "—"}</td>
                  <td className="px-4 py-3 text-slate-300">{new Date(fi.departureTime).toLocaleString()}</td>
                  <td className="px-4 py-3 text-slate-300">{new Date(fi.arrivalTime).toLocaleString()}</td>
                  <td className="px-4 py-3 text-slate-300">${fi.price}</td>
                  <td className="px-4 py-3 text-slate-300">{fi.availableSeats}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${STATUS_BADGE[fi.status]}`}>{fi.status}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => setEditing(row)} className="p-1.5 rounded-lg text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 transition"><Pencil size={15} /></button>
                      <button onClick={() => deleteMut.mutate(fi.id)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <Modal open={creating} onClose={() => setCreating(false)}>
        <h3 className="text-lg font-semibold text-white mb-4">New Schedule</h3>
        <InstanceForm onSubmit={(d) => createMut.mutate(d)} loading={createMut.isPending} />
      </Modal>
      <Modal open={!!editing} onClose={() => setEditing(null)}>
        <h3 className="text-lg font-semibold text-white mb-4">Edit Schedule</h3>
        {editing && <InstanceForm defaultValues={{ flightId: editing.flight_instances.flightId, aircraftId: editing.flight_instances.aircraftId, price: Number(editing.flight_instances.price), availableSeats: editing.flight_instances.availableSeats, status: editing.flight_instances.status }} onSubmit={(d) => updateMut.mutate({ id: editing.flight_instances.id, data: d })} loading={updateMut.isPending} />}
      </Modal>
    </div>
  );
}

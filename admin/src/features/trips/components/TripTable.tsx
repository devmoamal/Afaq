import { useTrips, useDeleteTrip } from "../hooks/useTrips";
import { Trip } from "../types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Globe, Clock, Pencil, Trash2 } from "lucide-react";

interface TripTableProps {
  onEdit: (trip: Trip) => void;
}

export function TripTable({ onEdit }: TripTableProps) {
  const { data: rawTrips, isLoading } = useTrips();
  const deleteMutation = useDeleteTrip();

  const trips = (rawTrips as any);

  if (isLoading) {
    return (
      <div className="rounded-lg border border-zinc-100 bg-white overflow-hidden">
        <div className="h-40 flex items-center justify-center text-zinc-400 font-medium text-xs animate-pulse tracking-widest uppercase">
            Loading...
        </div>
      </div>
    );
  }

  if (!trips?.length) {
    return (
      <div className="p-20 text-center rounded-xl border border-dashed border-zinc-200 bg-zinc-50/50">
        <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
            No routes found
        </p>
      </div>
    );
  }

  return (
    <div className="border-t border-zinc-100 bg-white overflow-hidden relative">
      <Table>
        <TableHeader className="bg-transparent">
          <TableRow className="hover:bg-transparent border-none h-10">
            <TableHead className="w-12 pl-4 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">ID</TableHead>
            <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-zinc-900">Route</TableHead>
            <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-zinc-900">Duration</TableHead>
            <TableHead className="text-right pr-4 text-[11px] font-semibold uppercase tracking-wider text-zinc-900">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {trips.map((trip: any) => (
            <TableRow key={trip.id} className="hover:bg-zinc-50 border-zinc-100 h-14">
              <TableCell className="pl-4 font-mono text-[10px] text-zinc-400">#{trip.id}</TableCell>
              <TableCell>
                <div className="flex items-center gap-3">
                  <div className="p-1.5 bg-zinc-50 border border-zinc-100 rounded text-zinc-400">
                    <Globe size={14} />
                  </div>
                  <span className="font-bold text-[13px] text-zinc-900 tracking-tight">{trip.origin} <span className="text-zinc-300 mx-1">→</span> {trip.destination}</span>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2 text-zinc-500">
                  <Clock size={12} className="text-zinc-300" />
                  <span className="text-[11px] font-bold tracking-tight">{trip.duration} Minutes</span>
                </div>
              </TableCell>
              <TableCell className="text-right pr-4">
                <div className="flex items-center justify-end gap-1">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-7 w-7 p-0 text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 rounded"
                    onClick={() => onEdit(trip)}
                  >
                    <Pencil size={12} />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-7 w-7 p-0 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded"
                    onClick={() => { if(confirm("Delete this trip?")) deleteMutation.mutate(trip.id); }}
                    disabled={deleteMutation.isPending}
                  >
                    <Trash2 size={12} />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

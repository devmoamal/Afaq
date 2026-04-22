import { useFlights, useDeleteFlight } from "../hooks/useFlights";
import { FlightWithDetails } from "../types";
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
import { Plane, Calendar, Clock, Pencil, Trash2, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

interface FlightTableProps {
  onEdit: (flight: FlightWithDetails) => void;
}

export function FlightTable({ onEdit }: FlightTableProps) {
  const { data: rawFlights, isLoading } = useFlights();
  const deleteMutation = useDeleteFlight();

  const flights = (rawFlights as any);

  if (isLoading) {
    return (
      <div className="rounded-lg border border-zinc-100 bg-white overflow-hidden">
        <div className="h-40 flex items-center justify-center text-zinc-400 font-medium text-xs animate-pulse tracking-widest uppercase">
            Loading...
        </div>
      </div>
    );
  }

  if (!flights?.length) {
    return (
      <div className="p-20 text-center rounded-xl border border-dashed border-zinc-200 bg-zinc-50/50">
        <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
            No flights found
        </p>
      </div>
    );
  }

  return (
    <div className="border-t border-zinc-100 bg-white overflow-hidden">
      <Table>
        <TableHeader className="bg-transparent">
          <TableRow className="hover:bg-transparent border-none h-10">
            <TableHead className="w-12 pl-4 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">ID</TableHead>
            <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-zinc-900">Route</TableHead>
            <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-zinc-900">Schedule</TableHead>
            <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-zinc-900">Fare</TableHead>
            <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-zinc-900">Status</TableHead>
            <TableHead className="text-right pr-4 text-[11px] font-semibold uppercase tracking-wider text-zinc-900">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {flights.map((flight: any) => {
            const departureDate = new Date(flight.flights.departureTime);
            return (
                <TableRow key={flight.flights.id} className="hover:bg-zinc-50 border-zinc-100 h-14">
                <TableCell className="pl-4 font-mono text-[10px] text-zinc-400">#{flight.flights.id}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 bg-zinc-50 border border-zinc-100 rounded text-zinc-400">
                      <Plane size={14} />
                    </div>
                    <div className="flex flex-col">
                        <span className="font-bold text-[13px] text-zinc-900 tracking-tight leading-none">{flight.trips.origin} <span className="text-zinc-300 mx-1">→</span> {flight.trips.destination}</span>
                        <span className="text-[10px] font-medium text-zinc-400 mt-1 uppercase tracking-wider leading-none">{flight.aircrafts.model}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                    <div className="flex flex-col">
                        <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-[11px] leading-none">
                            <Calendar size={10} className="text-zinc-300" />
                            {departureDate.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}
                        </div>
                        <div className="flex items-center gap-1.5 text-zinc-400 font-medium text-[10px] mt-1 leading-none">
                            <Clock size={10} className="text-zinc-300" />
                            {departureDate.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
                        </div>
                    </div>
                </TableCell>
                <TableCell>
                    <span className="text-[11px] font-bold text-zinc-900 tracking-tight">${flight.flights.price.toLocaleString()}</span>
                </TableCell>
                <TableCell>
                    <Badge variant="outline" className={cn(
                        "text-[9px] font-bold uppercase tracking-wider h-5 px-2 rounded-full",
                        flight.flights.status === "scheduled" ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-zinc-50 text-zinc-600 border-zinc-100"
                    )}>
                    {flight.flights.status}
                    </Badge>
                </TableCell>
                <TableCell className="text-right pr-4">
                  <div className="flex items-center justify-end gap-1">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-7 w-7 p-0 text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 rounded"
                      onClick={() => onEdit(flight)}
                    >
                      <Pencil size={12} />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-7 w-7 p-0 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded"
                      onClick={() => { if(confirm("Delete this flight?")) deleteMutation.mutate(flight.flights.id); }}
                      disabled={deleteMutation.isPending}
                    >
                      <Trash2 size={12} />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}

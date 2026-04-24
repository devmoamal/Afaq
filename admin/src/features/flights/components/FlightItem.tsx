import { FlightWithDetails } from "../types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plane, Calendar, Clock, Pencil, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface FlightItemProps {
  flight: FlightWithDetails;
  onEdit: (flight: FlightWithDetails) => void;
  onDelete: (id: number) => void;
  isDeleting: boolean;
}

export function FlightItem({
  flight,
  onEdit,
  onDelete,
  isDeleting,
}: FlightItemProps) {
  const departureDate = new Date(flight.flights.departureTime);

  return (
    <Card className="bg-white border-zinc-200 shadow-sm transition-all duration-200 hover:border-zinc-300 group animate-fade-in overflow-hidden rounded-xl">
      <CardContent className="p-0">
        <div className="p-4 space-y-5">
          <div className="flex justify-between items-start">
            <div className="flex gap-3">
              <div className="p-2 bg-zinc-50 border border-zinc-100 rounded-md group-hover:bg-zinc-100 transition-colors">
                <Plane
                  size={14}
                  className="text-zinc-400 group-hover:text-zinc-600 transition-colors"
                />
              </div>
              <div className="flex flex-col justify-center">
                <Badge
                  variant="outline"
                  className="w-fit text-[9px] font-bold border-emerald-100 bg-emerald-50 text-emerald-600 mb-0.5 h-3.5 px-1.5 rounded-full uppercase tracking-wider"
                >
                  Active
                </Badge>
                <span className="text-[10px] font-bold text-zinc-400 tracking-wider">
                  FL-{flight.flights.id}
                </span>
              </div>
            </div>
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="w-7 h-7 rounded-md text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 transition-all"
                onClick={() => onEdit(flight)}
              >
                <Pencil size={12} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="w-7 h-7 rounded-md text-zinc-400 hover:text-red-600 hover:bg-red-50 transition-all"
                onClick={() => {
                  if (confirm("Abort this dispatch instance?"))
                    onDelete(flight.flights.id);
                }}
                disabled={isDeleting}
              >
                <Trash2 size={12} />
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-lg font-bold text-zinc-900 tracking-tight leading-none">
                  {flight.trips.from}
                </span>
                <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest mt-1">
                  Departure
                </span>
              </div>
              <div className="flex flex-col items-center gap-1 px-4 flex-1">
                <div className="w-full h-px bg-zinc-100 relative">
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-zinc-50 border border-zinc-200" />
                </div>
              </div>
              <div className="flex flex-col text-right">
                <span className="text-lg font-bold text-zinc-900 tracking-tight leading-none">
                  {flight.trips.to}
                </span>
                <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest mt-1">
                  Arrival
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-100">
              <div className="space-y-0.5">
                <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Calendar size={10} /> Schedule
                </p>
                <p className="text-[11px] font-bold text-zinc-800">
                  {departureDate.toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                  })}{" "}
                  •{" "}
                  {departureDate.toLocaleTimeString("en-GB", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
              <div className="space-y-0.5">
                <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Clock size={10} /> Status
                </p>
                <p className="text-[11px] font-bold text-emerald-600">
                  On Target
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="px-4 py-2.5 bg-zinc-50 border-t border-zinc-100 flex justify-between items-center text-[10px]">
          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              <span className="text-zinc-900 font-bold tracking-tight leading-none">
                {flight.aircrafts.model}
              </span>
              <span className="text-[8px] text-zinc-400 font-bold uppercase tracking-widest leading-none mt-1">
                Asset Reference
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4 text-right">
            <div className="flex flex-col">
              <span className="text-zinc-900 font-bold tracking-tight leading-none">
                ${flight.flights.price.toLocaleString()}
              </span>
              <span className="text-[8px] text-zinc-400 font-bold uppercase tracking-widest leading-none mt-1">
                Price
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

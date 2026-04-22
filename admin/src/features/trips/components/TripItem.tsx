import { Trip } from "../types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, Pencil, Trash2, Globe } from "lucide-react";

interface TripItemProps {
  trip: Trip;
  onEdit: (trip: Trip) => void;
  onDelete: (id: number) => void;
  isDeleting: boolean;
}

export function TripItem({ trip, onEdit, onDelete, isDeleting }: TripItemProps) {
  return (
    <Card className="bg-white border-zinc-200 shadow-sm transition-all duration-200 hover:border-zinc-300 group animate-fade-in overflow-hidden rounded-xl">
      <CardContent className="p-0">
        <div className="p-4 space-y-4">
          <div className="flex justify-between items-start">
            <div className="p-2 bg-zinc-50 border border-zinc-100 rounded-md group-hover:bg-zinc-100 transition-colors">
                <Globe size={14} className="text-zinc-400 group-hover:text-zinc-600 transition-colors" />
            </div>
            <div className="flex gap-1">
                <Button 
                    variant="ghost" 
                    size="icon" 
                    className="w-7 h-7 rounded-md text-zinc-400 hover:text-zinc-900 transition-all outline-none" 
                    onClick={() => onEdit(trip)}
                >
                    <Pencil size={12} />
                </Button>
                <Button 
                    variant="ghost" 
                    size="icon" 
                    className="w-7 h-7 rounded-md text-zinc-400 hover:text-red-600 hover:bg-red-50 transition-all" 
                    onClick={() => { if(confirm("Terminate this vector route?")) onDelete(trip.id); }}
                    disabled={isDeleting}
                >
                    <Trash2 size={12} />
                </Button>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest leading-none">Vector Path</p>
            <div className="flex items-center gap-3">
                <div className="flex flex-col">
                    <span className="text-base font-bold text-zinc-900 tracking-tight">{trip.origin}</span>
                </div>
                <div className="flex-1 h-px bg-zinc-100 relative">
                    <ArrowRight size={10} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-zinc-200" />
                </div>
                <div className="flex flex-col text-right">
                    <span className="text-base font-bold text-zinc-900 tracking-tight">{trip.destination}</span>
                </div>
            </div>
          </div>
        </div>

        <div className="px-4 py-2 bg-zinc-50 border-t border-zinc-100 flex justify-between items-center">
            <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-white border border-zinc-100 flex items-center justify-center">
                    <Clock size={10} className="text-zinc-300" />
                </div>
                <div className="flex flex-col">
                    <span className="text-[11px] font-bold text-zinc-900 tracking-tight leading-none">{trip.duration} Minutes</span>
                    <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest leading-none mt-0.5">Est. Duration</span>
                </div>
            </div>
            <span className="font-mono text-[9px] text-zinc-300 font-bold">#{trip.id}</span>
        </div>
      </CardContent>
    </Card>
  );
}

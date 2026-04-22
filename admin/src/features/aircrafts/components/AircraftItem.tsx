import { Aircraft } from "../types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plane, Users, Hash, Pencil, Trash2 } from "lucide-react";

interface AircraftItemProps {
  aircraft: Aircraft;
  onEdit: (aircraft: Aircraft) => void;
  onDelete: (id: number) => void;
  isDeleting: boolean;
}

export function AircraftItem({ aircraft, onEdit, onDelete, isDeleting }: AircraftItemProps) {
  return (
    <Card className="bg-white border-zinc-200 shadow-sm transition-all duration-200 hover:border-zinc-300 group animate-fade-in rounded-xl">
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-4">
          <div className="p-2 bg-zinc-50 border border-zinc-100 rounded-md group-hover:bg-zinc-100 transition-colors">
            <Plane size={14} className="text-zinc-400 group-hover:text-zinc-600 transition-colors" />
          </div>
          <div className="flex gap-1">
            <Button 
                variant="ghost" 
                size="icon" 
                className="w-7 h-7 rounded-md text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 transition-all" 
                onClick={() => onEdit(aircraft)}
            >
              <Pencil size={12} />
            </Button>
            <Button 
                variant="ghost" 
                size="icon" 
                className="w-7 h-7 rounded-md text-zinc-400 hover:text-red-600 hover:bg-red-50 transition-all" 
                onClick={() => { if(confirm("Decommission this asset?")) onDelete(aircraft.id); }}
                disabled={isDeleting}
            >
              <Trash2 size={12} />
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-[10px] font-semibold text-zinc-400 uppercase tracking-widest mb-1 leading-none">Model Specification</p>
            <h3 className="text-base font-bold text-zinc-900 tracking-tight">{aircraft.model}</h3>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-3 border-t border-zinc-100">
            <div className="space-y-0.5">
              <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
                <Users size={10} /> Capacity
              </p>
              <p className="text-xs font-bold text-zinc-800">{aircraft.totalSeats} Seats</p>
            </div>
            <div className="space-y-0.5">
              <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
                <Hash size={10} /> Registry
              </p>
              <p className="text-xs font-bold text-zinc-500 opacity-60">#{aircraft.id}</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

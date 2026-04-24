import { TicketWithDetails } from "../types";
import { Plane, Calendar, Clock, User, Hash, MapPin, QrCode } from "lucide-react";
import { format } from "date-fns";

interface TicketPrintViewProps {
  ticket: any; // Using any for simplicity as types might vary slightly
}

export function TicketPrintView({ ticket }: TicketPrintViewProps) {
  const departureDate = new Date(ticket.flight?.departureTime || new Date());
  
  return (
    <div className="w-full max-w-2xl mx-auto bg-white border-2 border-zinc-200 rounded-2xl overflow-hidden shadow-sm font-sans text-black">
      {/* Header / Airline Name */}
      <div className="bg-accent-blue p-6 flex justify-between items-center text-white">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md">
            <Plane size={24} className="fill-white" />
          </div>
          <div>
            <h2 className="text-xl font-black tracking-tighter uppercase italic leading-none">Afaq Airlines</h2>
            <p className="text-[10px] font-bold opacity-80 uppercase tracking-widest mt-1">Official Boarding Pass</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-bold opacity-60 uppercase">Ticket ID</p>
          <p className="text-lg font-mono font-bold leading-none">#{ticket.id}</p>
        </div>
      </div>

      <div className="flex divide-x divide-dashed divide-zinc-200">
        {/* Main Body */}
        <div className="flex-[2.5] p-6 space-y-6">
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Passenger Name</p>
              <div className="flex items-center gap-2">
                <User size={14} className="text-accent-blue" />
                <span className="text-lg font-bold tracking-tight">{ticket.passengerName}</span>
              </div>
            </div>
            <div className="space-y-1 text-right">
              <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Flight Number</p>
              <div className="flex items-center justify-end gap-2">
                <Hash size={14} className="text-accent-blue" />
                <span className="text-lg font-bold tracking-tight">FL-{ticket.flightId}</span>
              </div>
            </div>
          </div>

          {/* Route Info */}
          <div className="bg-zinc-50 rounded-xl p-4 flex items-center justify-between relative">
            <div className="z-10 bg-zinc-50 pr-4">
              <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">From</p>
              <p className="text-2xl font-black text-black tracking-tighter">{ticket.flight?.trip?.from || "NAJAF"}</p>
              <p className="text-[11px] font-medium text-zinc-500 mt-0.5 flex items-center gap-1">
                <MapPin size={10} /> Al-Najaf Intl
              </p>
            </div>

            <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
              <Plane size={16} className="text-zinc-200" />
              <div className="w-24 h-px border-t border-dashed border-zinc-200" />
            </div>

            <div className="z-10 bg-zinc-50 pl-4 text-right">
              <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">To</p>
              <p className="text-2xl font-black text-black tracking-tighter">{ticket.flight?.trip?.to || "BAGHDAD"}</p>
              <p className="text-[11px] font-medium text-zinc-500 mt-0.5 flex items-center justify-end gap-1">
                <MapPin size={10} /> Arrival Gate
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 border-t border-zinc-100 pt-6">
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1">
                <Calendar size={10} /> Date
              </p>
              <p className="text-sm font-bold">{format(departureDate, "dd MMM yyyy")}</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1">
                <Clock size={10} /> Boarding
              </p>
              <p className="text-sm font-bold">{format(departureDate, "HH:mm")}</p>
            </div>
            <div className="space-y-1 text-right">
              <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Seat</p>
              <p className="text-sm font-black text-accent-blue">{ticket.seatNumber || "GEN"}</p>
            </div>
          </div>
        </div>

        {/* Stub */}
        <div className="flex-1 bg-zinc-50/50 p-6 flex flex-col items-center justify-between border-l border-zinc-100">
          <div className="w-full space-y-4">
             <div className="text-center">
                <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest leading-none">Gate</p>
                <p className="text-xl font-black text-black mt-1">A12</p>
             </div>
             <div className="text-center">
                <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest leading-none">Class</p>
                <p className="text-sm font-bold text-zinc-600 mt-1 uppercase">Economy</p>
             </div>
          </div>

          <div className="w-20 h-20 bg-white border border-zinc-200 rounded-xl flex items-center justify-center">
            <QrCode size={48} className="text-zinc-900" strokeWidth={1.5} />
          </div>

          <p className="text-[8px] font-bold text-zinc-300 uppercase tracking-[0.2em] -rotate-90 mt-4 from-center whitespace-nowrap">
            BOARDING PASS STUB
          </p>
        </div>
      </div>

      {/* Footer / Instructions */}
      <div className="bg-zinc-100 p-3 text-center border-t border-zinc-200">
        <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">
          Please present this pass and valid ID at the boarding gate 45 minutes prior to departure.
        </p>
      </div>
    </div>
  );
}

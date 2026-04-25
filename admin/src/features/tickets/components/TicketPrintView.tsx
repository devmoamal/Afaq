import { Plane } from "lucide-react";
import { format } from "date-fns";
import Barcode from "react-barcode";

interface TicketPrintViewProps {
  ticket: any;
}

export function TicketPrintView({ ticket }: TicketPrintViewProps) {
  const departureDate = new Date(ticket.flight?.departureTime || new Date());
  const arrivalDate = ticket.flight?.arrivalTime
    ? new Date(ticket.flight.arrivalTime)
    : null;
  const fromCode =
    ticket.flight?.trip?.from?.substring(0, 3).toUpperCase() || "NAJ";
  const toCode =
    ticket.flight?.trip?.to?.substring(0, 3).toUpperCase() || "BGH";

  const nameLength = (ticket.passengerName || "").length;
  const nameFontSize =
    nameLength > 40 ? 11 : nameLength > 28 ? 13 : nameLength > 18 ? 16 : 20;

  // Real data for barcode: TicketID + Booking Reference
  const barcodeValue = `${ticket.id}-${ticket.booking?.reference || "TKT"}`;

  return (
    <div className="w-full max-w-[500px] mx-auto bg-white rounded-2xl overflow-hidden shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] font-sans text-black flex flex-col ticket-print-source">
      {/* Header - Airline Branding Only */}
      <div className="bg-accent-blue px-6 py-5 flex items-center">
        <div className="flex items-center gap-2.5">
          <div className="bg-white rounded-md w-8 h-8 flex items-center justify-center shadow-sm">
            <Plane size={16} className="text-accent-blue fill-accent-blue" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-white font-black text-xl italic tracking-tight">
              Afaq
            </span>
            <span className="text-white/70 font-semibold text-xs tracking-wide">
              Airline
            </span>
          </div>
        </div>
      </div>

      {/* Passenger Name - Above Route Cards */}
      <div className="px-6 pt-5">
        <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-1">
          Passenger
        </p>
        <h1
          className="font-black text-zinc-900 leading-tight tracking-tight"
          style={{
            fontSize: `${nameFontSize}px`,
            wordBreak: "break-word",
          }}
        >
          {ticket.passengerName}
        </h1>
      </div>

      {/* Route Section */}
      <div className="px-6 pt-4 pb-4">
        <div className="flex gap-3">
          {/* FROM */}
          <div className="flex-1 border border-zinc-100 rounded-xl p-4 bg-zinc-50/50">
            <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-2">
              From
            </p>
            <h2 className="text-4xl font-black tracking-tighter text-zinc-900 leading-none">
              {fromCode}
            </h2>
            <p className="text-[11px] font-bold text-zinc-500 uppercase mt-2 tracking-wide">
              {ticket.flight?.trip?.from}
            </p>
            <div className="mt-3 pt-3 border-t border-zinc-100">
              <p className="text-xs font-black text-zinc-900">
                {format(departureDate, "hh:mm a")}
              </p>
              <p className="text-[9px] font-medium text-zinc-400 mt-0.5">
                {format(departureDate, "MMM dd, yyyy")}
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="flex flex-col items-center justify-center gap-2 py-2">
            <div className="w-px flex-1 border-l border-dashed border-zinc-200" />
            <div className="p-2 border border-zinc-100 rounded-full bg-white shadow-sm">
              <Plane size={12} className="text-accent-blue" />
            </div>
            <div className="w-px flex-1 border-l border-dashed border-zinc-200" />
          </div>

          {/* TO */}
          <div className="flex-1 border border-zinc-100 rounded-xl p-4 bg-zinc-50/50">
            <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-2">
              To
            </p>
            <h2 className="text-4xl font-black tracking-tighter text-accent-blue leading-none">
              {toCode}
            </h2>
            <p className="text-[11px] font-bold text-zinc-500 uppercase mt-2 tracking-wide">
              {ticket.flight?.trip?.to}
            </p>
            <div className="mt-3 pt-3 border-t border-zinc-100">
              <p className="text-xs font-black text-zinc-900">
                {arrivalDate ? format(arrivalDate, "hh:mm a") : "—"}
              </p>
              <p className="text-[9px] font-medium text-zinc-400 mt-0.5">
                {arrivalDate ? format(arrivalDate, "MMM dd, yyyy") : "—"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Details Chips Row */}
      <div className="px-6 pb-6">
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: "Flight", value: `FL-${ticket.flightId}` },
            { label: "Booking Code", value: ticket.booking?.reference || "—" },
          ].map((item) => (
            <div
              key={item.label}
              className="border border-zinc-100 rounded-xl p-3 text-center bg-zinc-50/50"
            >
              <p className="text-sm font-black text-zinc-900 leading-none">
                {item.value}
              </p>
              <p className="text-[8px] font-bold text-zinc-400 uppercase tracking-wider mt-1.5">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Barcode Section */}
      <div className="relative px-6 pb-6">
        {/* Ticket cut-out circles */}
        <div className="absolute -left-3 top-0 w-6 h-6 bg-white rounded-full border border-zinc-100 shadow-inner" />
        <div className="absolute -right-3 top-0 w-6 h-6 bg-white rounded-full border border-zinc-100 shadow-inner" />
        <div className="border-t border-dashed border-zinc-200 mb-5" />

        {/* Barcode */}
        <div className="flex flex-col items-center justify-center py-2 grayscale opacity-90 hover:opacity-100 transition-opacity">
          <Barcode 
            value={barcodeValue}
            width={1.2}
            height={40}
            fontSize={0} // We'll show the number below manually for better style
            margin={0}
            background="transparent"
          />
          <p className="text-center text-[9px] font-mono font-bold text-zinc-400 tracking-[0.3em] mt-3 uppercase">
            Ticket No. {String(ticket.id).padStart(9, "0")}
          </p>
        </div>
      </div>
    </div>
  );
}

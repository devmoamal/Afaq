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
    <div className="w-full max-w-[500px] mx-auto bg-white rounded-2xl overflow-hidden border border-zinc-100 font-sans text-black flex flex-col ticket-print-source">
      {/* Header - Official Branding */}
      <div className="bg-white border-b border-zinc-50 px-6 py-6 flex items-center justify-between">
        <img src="/images/afaq_blue_logo.png" alt="Afaq Logo" className="h-7 w-auto" />
        <div className="text-right">
          <p className="text-[10px] font-bold text-zinc-900 tracking-tight uppercase">Boarding Pass</p>
          <p className="text-[8px] font-bold text-zinc-400 uppercase tracking-[0.2em]">Official Ticket</p>
        </div>
      </div>

      {/* Passenger Name & Seat - Premium Layout */}
      <div className="px-6 pt-6 flex items-end justify-between">
        <div>
          <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-1">
            Passenger Name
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
        <div className="text-right pb-1">
           <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-1">
            Seat
          </p>
          <p className="text-3xl font-black text-accent-blue tracking-tighter leading-none">
            {ticket.seatNumber || "—"}
          </p>
        </div>
      </div>

      {/* Route Section */}
      <div className="px-6 pt-6 pb-6">
        <div className="flex gap-3">
          {/* FROM */}
          <div className="flex-1 border border-zinc-100 rounded-2xl p-5 bg-zinc-50/30 text-center flex flex-col items-center">
            <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-2">
              From
            </p>
            <h2 className="text-4xl font-black tracking-tighter text-zinc-900 leading-none">
              {fromCode}
            </h2>
            <p className="text-[11px] font-bold text-zinc-500 uppercase mt-2 tracking-wide truncate w-full">
              {ticket.flight?.trip?.from}
            </p>
            <div className="mt-4 pt-4 border-t border-zinc-100 w-full">
              <p className="text-sm font-black text-zinc-900">
                {format(departureDate, "hh:mm a")}
              </p>
              <p className="text-[10px] font-bold text-zinc-400 mt-1 uppercase">
                {format(departureDate, "MMM dd, yyyy")}
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="flex flex-col items-center justify-center gap-2 py-2">
            <div className="w-px flex-1 border-l border-dashed border-zinc-200" />
            <div className="p-2.5 border border-zinc-100 rounded-full bg-white">
              <Plane size={14} className="text-accent-blue" />
            </div>
            <div className="w-px flex-1 border-l border-dashed border-zinc-200" />
          </div>

          {/* TO */}
          <div className="flex-1 border border-zinc-100 rounded-2xl p-5 bg-zinc-50/30 text-center flex flex-col items-center">
            <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-2">
              To
            </p>
            <h2 className="text-4xl font-black tracking-tighter text-accent-blue leading-none">
              {toCode}
            </h2>
            <p className="text-[11px] font-bold text-zinc-500 uppercase mt-2 tracking-wide truncate w-full">
              {ticket.flight?.trip?.to}
            </p>
            <div className="mt-4 pt-4 border-t border-zinc-100 w-full">
              <p className="text-sm font-black text-zinc-900">
                {arrivalDate ? format(arrivalDate, "hh:mm a") : "—"}
              </p>
              <p className="text-[10px] font-bold text-zinc-400 mt-1 uppercase">
                {arrivalDate ? format(arrivalDate, "MMM dd, yyyy") : "—"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Details Chips Row */}
      <div className="px-6 pb-6">
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "Flight", value: `FL-${ticket.flightId}` },
            { label: "Ref", value: ticket.booking?.reference || "—" },
          ].map((item) => (
            <div
              key={item.label}
              className="border border-zinc-100 rounded-2xl p-3 text-center bg-white"
            >
              <p className="text-xs font-black text-zinc-900 leading-none">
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
      <div className="relative px-6 pb-8">
        <div className="border-t border-dashed border-zinc-200 mb-6" />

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

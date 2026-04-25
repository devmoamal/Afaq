import { useState } from "react";
import { createPortal } from "react-dom";
import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { TicketPrintView } from "@/features/tickets/components/TicketPrintView";
import { useBookingTickets } from "@/features/bookings/hooks/useBookings";

interface TicketPrintDialogProps {
  tickets?: any[];
  bookingId?: number | null;
  open: boolean;
  onClose: () => void;
  title?: string;
}

export function TicketPrintDialog({
  tickets: providedTickets,
  bookingId,
  open,
  onClose,
  title = "Booking Tickets",
}: TicketPrintDialogProps) {
  const { data: rawTickets, isLoading } = useBookingTickets(bookingId || null);
  const fetchedTickets = (rawTickets as any)?.data ?? rawTickets ?? [];
  const tickets = providedTickets || fetchedTickets || [];

  const [printTicket, setPrintTicket] = useState<any>(null);

  const handlePrint = (ticket: any) => {
    setPrintTicket(ticket);
    requestAnimationFrame(() => {
      setTimeout(() => {
        window.print();
        setPrintTicket(null);
      }, 80);
    });
  };

  return (
    <>
      <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
        <DialogContent className="max-w-xl bg-white border-zinc-100 p-0 overflow-hidden rounded-2xl">
          <DialogHeader className="p-4 border-b border-zinc-100">
            <DialogTitle className="text-sm font-bold text-zinc-900">
              {title}
            </DialogTitle>
          </DialogHeader>

          <div
            className="overflow-y-auto max-h-[85vh] px-4 pb-12 pt-10 flex flex-col items-center gap-10"
            style={{ scrollbarGutter: "stable" }}
          >
            {isLoading ? (
              <div className="py-20 text-zinc-400 text-sm font-medium animate-pulse flex flex-col items-center gap-4">
                <div className="w-8 h-8 border-2 border-accent-blue border-t-transparent rounded-full animate-spin" />
                Fetching tickets...
              </div>
            ) : tickets.length === 0 ? (
              <div className="py-20 text-zinc-400 text-sm font-medium">
                No tickets available.
              </div>
            ) : (
              tickets.map((ticket: any, i: number) => (
                <div
                  key={ticket.id}
                  className="w-full max-w-[500px] flex flex-col items-center gap-6 pb-10 last:pb-0 border-b last:border-0 border-zinc-100/50"
                >
                  {tickets.length > 1 && (
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em] self-start mb-2">
                      Ticket {i + 1} of {tickets.length}
                    </p>
                  )}
                  <div className="w-full">
                    <TicketPrintView ticket={ticket} />
                  </div>
                  <Button
                    className="h-9 px-6 bg-accent-blue text-white hover:bg-accent-blue/90 font-bold text-[11px] rounded-lg active:scale-95 transition-all disabled:bg-zinc-200"
                    onClick={() => handlePrint(ticket)}
                  >
                    <Printer size={13} /> Print This Ticket
                  </Button>
                </div>
              ))
            )}
          </div>
        </DialogContent>
      </Dialog>

      {printTicket &&
        createPortal(
          <div id="ticket-print-root">
            <TicketPrintView ticket={printTicket} />
          </div>,
          document.body,
        )}
    </>
  );
}

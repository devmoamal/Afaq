import { useState } from "react";
import { createPortal } from "react-dom";
import { useBookings, useBookingTickets, useCreateBooking } from "../hooks/useBookings";
import { Hash, Phone, Mail, Printer, Plus } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Table, Column } from "@/components/Table";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { TicketPrintView } from "@/features/tickets/components/TicketPrintView";
import { BookingForm } from "./BookingForm";

import { useDebounce } from "@/hooks/useDebounce";

function BookingTicketsPrintDialog({
  bookingId,
  open,
  onClose,
}: {
  bookingId: number | null;
  open: boolean;
  onClose: () => void;
}) {
  const { data: rawTickets, isLoading } = useBookingTickets(bookingId);
  const tickets = (rawTickets as any)?.data ?? rawTickets ?? [];
  const [printTicket, setPrintTicket] = useState<any>(null);

  const handlePrint = (ticket: any) => {
    setPrintTicket(ticket);
    // Wait for portal to mount, then print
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
        <DialogContent className="max-w-xl bg-white border-zinc-100 p-0 overflow-hidden shadow-2xl rounded-2xl">
          <DialogHeader className="p-4 border-b border-zinc-100">
            <DialogTitle className="text-sm font-bold text-zinc-900">
              Booking Tickets
            </DialogTitle>
          </DialogHeader>

          <div className="overflow-y-auto max-h-[78vh] p-6 space-y-8">
            {isLoading ? (
              <div className="flex items-center justify-center h-32 text-zinc-400 text-sm font-medium">
                Loading tickets...
              </div>
            ) : tickets.length === 0 ? (
              <div className="flex items-center justify-center h-32 text-zinc-400 text-sm font-medium">
                No tickets found for this booking.
              </div>
            ) : (
              tickets.map((ticket: any, i: number) => (
                <div key={ticket.id} className="space-y-3">
                  {tickets.length > 1 && (
                    <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">
                      Ticket {i + 1} of {tickets.length}
                    </p>
                  )}
                  <TicketPrintView ticket={ticket} />
                  <Button
                    className="w-full h-10 bg-accent-blue text-white hover:bg-accent-blue/90 font-bold text-xs gap-2 rounded-xl active:scale-95 transition-all"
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

      {/* Print Portal - renders outside dialog, only this is visible when printing */}
      {printTicket && createPortal(
        <div id="ticket-print-root">
          <TicketPrintView ticket={printTicket} />
        </div>,
        document.body
      )}
    </>
  );
}

export function BookingTable() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [printBookingId, setPrintBookingId] = useState<number | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const debouncedSearch = useDebounce(search, 300);

  const { mutate: createBooking, isPending: isCreating } = useCreateBooking();

  const { data: rawData, isLoading, isFetching } = useBookings(page, 10, debouncedSearch, sortOrder);
  const data = rawData as any;
  const bookings = data?.data;
  const totalPages = data?.totalPages || 1;

  const columns: Column<any>[] = [
    {
      header: "ID",
      accessor: (b) => (
        <span className="font-mono text-[10px] text-zinc-400 font-bold tracking-tighter">
          #{b.id}
        </span>
      ),
      className: "w-[80px]",
    },
    {
      header: "Reference",
      accessor: (b) => (
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-zinc-50 border border-zinc-100 flex items-center justify-center">
            <Hash size={11} className="text-zinc-400" />
          </div>
          <span className="font-bold text-[11px] text-black tracking-tight">
            {b.reference}
          </span>
        </div>
      ),
    },
    {
      header: "Customer",
      accessor: (b) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-7 w-7 border border-zinc-100">
            <AvatarFallback className="bg-accent-blue text-white font-bold text-[9px] uppercase">
              {b.customerName[0]}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-bold text-[13px] text-black tracking-tight leading-none">
              {b.customerName}
            </span>
            <div className="flex items-center gap-1.5 mt-1">
              <Mail size={10} className="text-zinc-300" />
              <span className="text-[10px] font-medium text-zinc-400 leading-none lowercase">
                {b.customerEmail}
              </span>
            </div>
          </div>
        </div>
      ),
    },
    {
      header: "Contact",
      accessor: (b) => (
        <div className="flex items-center gap-2 text-zinc-500">
          <Phone size={11} className="text-zinc-300" />
          <span className="text-[11px] font-bold tracking-tight text-black">
            {b.customerPhone}
          </span>
        </div>
      ),
    },
    {
      header: "Total Price",
      accessor: (b) => (
        <span className="text-[11px] font-bold text-black tracking-tight">
          {Number(b.totalPrice).toLocaleString()} IQD
        </span>
      ),
    },
    {
      header: "Date",
      accessor: (b) => (
        <span className="text-[11px] font-bold text-black tracking-tight">
          {new Date(b.createdAt).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </span>
      ),
    },
    {
      header: "Actions",
      align: "right",
      accessor: (b) => (
        <Button
          variant="ghost"
          size="sm"
          className="h-7 w-7 p-0 text-zinc-400 hover:text-accent-blue hover:bg-blue-50 rounded"
          onClick={(e) => {
            e.stopPropagation();
            setPrintBookingId(b.id);
          }}
          title="Print all tickets for this booking"
        >
          <Printer size={13} />
        </Button>
      ),
    },
  ];

  return (
    <>
      <Table
        columns={columns}
        data={bookings}
        isLoading={isLoading}
        isFetching={isFetching}
        emptyMessage="No bookings found"
        pagination={{
          page,
          totalPages,
          onPageChange: setPage,
        }}
        search={{
          value: search,
          onChange: (val) => {
            setSearch(val);
            setPage(1);
          },
          placeholder: "Search reference or customer...",
        }}
        sort={{
          order: sortOrder,
          onToggle: () => setSortOrder(sortOrder === "desc" ? "asc" : "desc"),
        }}
        actions={
          <Button
            onClick={() => setIsCreateModalOpen(true)}
            className="h-9 px-4 bg-accent-blue text-white hover:bg-accent-blue/90 font-bold text-[11px] gap-2 rounded-lg active:scale-95 transition-all shadow-sm"
          >
            <Plus size={14} /> Create Booking
          </Button>
        }
      />

      {/* Create Booking Modal */}
      <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
        <DialogContent className="sm:max-w-2xl bg-white border-zinc-200 p-0 rounded-xl overflow-hidden shadow-2xl">
          <DialogHeader className="p-4 border-b border-zinc-100">
            <DialogTitle className="text-sm font-bold text-zinc-900">
              New Flight Reservation
            </DialogTitle>
          </DialogHeader>
          <div className="p-4">
            <BookingForm 
              onSubmit={(data) => {
                createBooking(data, {
                  onSuccess: () => setIsCreateModalOpen(false)
                });
              }} 
              loading={isCreating} 
            />
          </div>
        </DialogContent>
      </Dialog>

      <BookingTicketsPrintDialog
        bookingId={printBookingId}
        open={!!printBookingId}
        onClose={() => setPrintBookingId(null)}
      />
    </>
  );
}

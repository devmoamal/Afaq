import { useState } from "react";
import { useFlights, useDeleteFlight } from "../hooks/useFlights";
import { FlightWithDetails } from "../types";
import { Button } from "@/components/ui/button";
import { Plane, Calendar, Clock, Pencil, Trash2, TicketPlus, Filter } from "lucide-react";
import { Table, Column } from "@/components/Table";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { FLIGHT_STATUSES } from "@afaq/shared";
import { useAuthStore } from "@/features/auth/stores/auth.store";
import { useCreateBooking } from "@/features/bookings/hooks/useBookings";
import { BookingForm } from "@/features/bookings/components/BookingForm";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { useDebounce } from "@/hooks/useDebounce";

interface FlightTableProps {
  onEdit: (flight: FlightWithDetails) => void;
  actions?: React.ReactNode;
}

export function FlightTable({ onEdit, actions }: FlightTableProps) {
  const adminUser = useAuthStore((state) => state.adminUser);
  const canManage = adminUser?.role === "Owner" || adminUser?.role === "Admin";

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const debouncedSearch = useDebounce(search, 300);

  const { data: rawData, isLoading, isFetching } = useFlights(
    page, 
    10, 
    debouncedSearch, 
    sortOrder,
    statusFilter
  );
  const deleteMutation = useDeleteFlight();
  const createBookingMutation = useCreateBooking();

  const data = rawData as any;
  const flights = data?.data as FlightWithDetails[];
  const totalPages = data?.totalPages || 1;

  const handleCreateBooking = (data: any) => {
    createBookingMutation.mutate(data, {
      onSuccess: () => setIsBookingOpen(false),
    });
  };

  const columns: Column<FlightWithDetails>[] = [
    {
      header: "ID",
      accessor: (flight: FlightWithDetails) => (
        <span className="font-mono text-[10px] text-zinc-400 font-bold">
          #{flight.id}
        </span>
      ),
      className: "w-12",
    },
    {
      header: "Route",
      accessor: (flight: FlightWithDetails) => (
        <div className="flex items-center gap-3">
          <div className="p-1.5 bg-zinc-50 border border-zinc-100 rounded text-zinc-400">
            <Plane size={14} />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-[13px] text-zinc-900 tracking-tight leading-none">
              {flight.trip.from}{" "}
              <span className="text-zinc-300 mx-1">→</span>{" "}
              {flight.trip.to}
            </span>
            <span className="text-[10px] font-medium text-zinc-400 mt-1 tracking-wider leading-none">
              {flight.aircraft.model}
            </span>
          </div>
        </div>
      ),
    },
    {
      header: "Schedule",
      accessor: (flight: FlightWithDetails) => {
        const departureDate = new Date(flight.departureTime);
        return (
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-[11px] leading-none">
              <Calendar size={10} className="text-zinc-300" />
              {departureDate.toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
              })}
            </div>
            <div className="flex items-center gap-1.5 text-zinc-400 font-medium text-[10px] mt-1 leading-none">
              <Clock size={10} className="text-zinc-300" />
              {departureDate.toLocaleTimeString("en-GB", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </div>
          </div>
        );
      },
    },
    {
      header: "Capacity",
      accessor: (flight: FlightWithDetails) => {
        const total = flight.aircraft.totalSeats;
        const available = flight.availableSeats;
        const percent = Math.round((available / total) * 100);
        
        return (
          <div className="flex flex-col gap-1.5 w-24">
            <div className="flex items-center justify-between text-[10px] font-bold tracking-tight">
              <span className={cn(
                available === 0 ? "text-red-600" : available < 10 ? "text-amber-600" : "text-zinc-900"
              )}>
                {available} / {total}
              </span>
              <span className="text-zinc-400 font-medium">{percent}%</span>
            </div>
            <div className="h-1 w-full bg-zinc-100 rounded-full overflow-hidden border border-zinc-200/50">
              <div 
                className={cn(
                  "h-full transition-all duration-500",
                  available === 0 ? "bg-red-500" : available < 10 ? "bg-amber-500" : "bg-accent-blue"
                )}
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        );
      },
    },
    {
      header: "Price",
      accessor: (flight: FlightWithDetails) => (
        <span className="text-[11px] font-bold text-zinc-900 tracking-tight">
          {flight.price.toLocaleString()} IQD
        </span>
      ),
    },
    {
      header: "Status",
      accessor: (flight: FlightWithDetails) => {
        const status = flight.status;
        return (
          <Badge
            variant="outline"
            className={cn(
              "text-[9px] font-bold uppercase tracking-wider h-5 px-1.5 rounded-md",
              status === FLIGHT_STATUSES.SCHEDULED && "bg-blue-50 text-blue-600 border-blue-100",
              status === FLIGHT_STATUSES.FLYING && "bg-purple-50 text-purple-600 border-purple-100",
              status === FLIGHT_STATUSES.AWAITING_ARRIVAL && "bg-indigo-50 text-indigo-600 border-indigo-100",
              status === FLIGHT_STATUSES.ARRIVED && "bg-green-50 text-green-600 border-green-100",
              status === FLIGHT_STATUSES.DELAYED && "bg-amber-50 text-amber-600 border-amber-100",
              status === FLIGHT_STATUSES.CANCELLED && "bg-red-50 text-red-600 border-red-100",
            )}
          >
            {status}
          </Badge>
        );
      },
    },
  ];

  if (canManage) {
    columns.push({
      header: "Actions",
      align: "right",
      accessor: (flight: FlightWithDetails) => (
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
            onClick={() => {
              if (confirm("Delete this flight?")) deleteMutation.mutate(flight.id);
            }}
            disabled={deleteMutation.isPending}
          >
            <Trash2 size={12} />
          </Button>
        </div>
      ),
    });
  }

  return (
    <>
      <Table
        columns={columns}
        data={flights}
        isLoading={isLoading}
        isFetching={isFetching}
        emptyMessage="No Flights Found"
        pagination={{
          page,
          totalPages,
          onPageChange: setPage,
        }}
        search={{
          value: search,
          onChange: (val: string) => {
            setSearch(val);
            setPage(1);
          },
          placeholder: "Search flights...",
        }}
        sort={{
          order: sortOrder,
          onToggle: () => setSortOrder(sortOrder === "desc" ? "asc" : "desc"),
        }}
        actions={
          <div className="flex items-center gap-2">
            <div className="relative group">
              <Filter size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-400 group-hover:text-zinc-600 transition-colors pointer-events-none" />
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setPage(1);
                }}
                className="h-9 pl-8 pr-3 bg-white border border-zinc-200 rounded-lg text-[11px] font-bold text-zinc-600 outline-none focus:ring-1 focus:ring-accent-blue focus:border-accent-blue transition-all appearance-none min-w-[120px] cursor-pointer hover:bg-zinc-50"
              >
                <option value="">All Statuses</option>
                <option value={FLIGHT_STATUSES.SCHEDULED}>Scheduled</option>
                <option value={FLIGHT_STATUSES.FLYING}>Flying</option>
                <option value={FLIGHT_STATUSES.AWAITING_ARRIVAL}>Awaiting Arrival</option>
                <option value={FLIGHT_STATUSES.ARRIVED}>Arrived</option>
                <option value={FLIGHT_STATUSES.DELAYED}>Delayed</option>
                <option value={FLIGHT_STATUSES.CANCELLED}>Cancelled</option>
              </select>
            </div>
            
            <Button
              size="sm"
              onClick={() => setIsBookingOpen(true)}
              className="h-9 px-4 bg-black text-white hover:bg-zinc-800 font-bold text-[11px] gap-2 rounded-lg active:scale-95 transition-all"
            >
              <TicketPlus size={14} /> New Booking
            </Button>
            {actions}
          </div>
        }
      />

      <Dialog open={isBookingOpen} onOpenChange={setIsBookingOpen}>
        <DialogContent className="sm:max-w-2xl bg-white border-zinc-200 p-0 rounded-2xl shadow-2xl overflow-hidden">
          <DialogHeader className="p-4 bg-white border-b border-zinc-100">
            <DialogTitle className="text-sm font-bold text-zinc-900 flex items-center gap-2">
              <TicketPlus size={16} className="text-accent-blue" />
              Quick Passenger Booking
            </DialogTitle>
          </DialogHeader>
          <div className="p-4">
            <BookingForm 
              onSubmit={handleCreateBooking}
              loading={createBookingMutation.isPending}
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

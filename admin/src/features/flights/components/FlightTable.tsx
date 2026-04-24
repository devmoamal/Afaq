import { useState } from "react";
import { useFlights, useDeleteFlight } from "../hooks/useFlights";
import { FlightWithDetails } from "../types";
import { Button } from "@/components/ui/button";
import { Plane, Calendar, Clock, Pencil, Trash2 } from "lucide-react";
import { Table, Column } from "@/components/Table";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { FLIGHT_STATUSES } from "@afaq/shared";
import { useAuthStore } from "@/features/auth/stores/auth.store";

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
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const debouncedSearch = useDebounce(search, 300);

  const { data: rawData, isLoading, isFetching } = useFlights(page, 10, debouncedSearch, sortOrder);
  const deleteMutation = useDeleteFlight();

  const data = rawData as any;
  const flights = data?.data as FlightWithDetails[];
  const totalPages = data?.totalPages || 1;

  const columns: Column<FlightWithDetails>[] = [
    {
      header: "ID",
      accessor: (flight: FlightWithDetails) => (
        <span className="font-mono text-[10px] text-zinc-400 font-bold">
          #{flight.flights.id}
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
              {flight.routes.from}{" "}
              <span className="text-zinc-300 mx-1">→</span>{" "}
              {flight.routes.to}
            </span>
            <span className="text-[10px] font-medium text-zinc-400 mt-1 tracking-wider leading-none">
              {flight.aircrafts.model}
            </span>
          </div>
        </div>
      ),
    },
    {
      header: "Schedule",
      accessor: (flight: FlightWithDetails) => {
        const departureDate = new Date(flight.flights.departureTime);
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
      header: "Price",
      accessor: (flight: FlightWithDetails) => (
        <span className="text-[11px] font-bold text-zinc-900 tracking-tight">
          {flight.flights.price.toLocaleString()} IQD
        </span>
      ),
    },
    {
      header: "Status",
      accessor: (flight: FlightWithDetails) => {
        const status = flight.flights.status;
        return (
          <Badge
            variant="outline"
            className={cn(
              "text-[9px] font-bold uppercase tracking-wider h-5 px-1.5 rounded-md",
              status === FLIGHT_STATUSES.SCHEDULED && "bg-blue-50 text-blue-600 border-blue-100",
              status === FLIGHT_STATUSES.FLYING && "bg-purple-50 text-purple-600 border-purple-100",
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
              if (confirm("Delete this flight?")) deleteMutation.mutate(flight.flights.id);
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
      actions={actions}
    />
  );
}

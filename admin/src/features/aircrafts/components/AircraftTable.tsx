import { useState } from "react";
import { useAircrafts, useDeleteAircraft } from "../hooks/useAircrafts";
import { Aircraft } from "../types";
import { Button } from "@/components/ui/button";
import { Plane, Users, Pencil, Trash2 } from "lucide-react";
import { Table, Column } from "@/components/Table";

import { useDebounce } from "@/hooks/useDebounce";

interface AircraftTableProps {
  onEdit: (aircraft: Aircraft) => void;
  actions?: React.ReactNode;
}

export function AircraftTable({ onEdit, actions }: AircraftTableProps) {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const debouncedSearch = useDebounce(search, 300);

  const { data: rawData, isLoading, isFetching } = useAircrafts(page, 10, debouncedSearch, sortOrder);
  const deleteMutation = useDeleteAircraft();

  const data = rawData as any;
  const aircrafts = data?.data;
  const totalPages = data?.totalPages || 1;

  const columns: Column<any>[] = [
    {
      header: "ID",
      accessor: (aircraft) => (
        <span className="font-mono text-[10px] text-zinc-400">
          #{aircraft.id}
        </span>
      ),
      className: "w-12",
    },
    {
      header: "Model",
      accessor: (aircraft) => (
        <div className="flex items-center gap-3">
          <div className="p-1.5 bg-zinc-50 border border-zinc-100 rounded text-zinc-400">
            <Plane size={14} />
          </div>
          <span className="font-bold text-[13px] text-zinc-900 tracking-tight">
            {aircraft.model}
          </span>
        </div>
      ),
    },
    {
      header: "Capacity",
      accessor: (aircraft) => (
        <div className="flex items-center gap-2 text-zinc-500">
          <Users size={12} className="text-zinc-300" />
          <span className="text-[11px] font-bold tracking-tight">
            {aircraft.totalSeats} Seats
          </span>
        </div>
      ),
    },
    {
      header: "Actions",
      align: "right",
      accessor: (aircraft) => (
        <div className="flex items-center justify-end gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="h-7 w-7 p-0 text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 rounded"
            onClick={() => onEdit(aircraft)}
          >
            <Pencil size={12} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="h-7 w-7 p-0 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded"
            onClick={() => {
              if (confirm("Delete this aircraft?"))
                deleteMutation.mutate(aircraft.id);
            }}
            disabled={deleteMutation.isPending}
          >
            <Trash2 size={12} />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      data={aircrafts}
      isLoading={isLoading}
      isFetching={isFetching}
      emptyMessage="No aircrafts found"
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
        placeholder: "Search aircraft model...",
      }}
      sort={{
        order: sortOrder,
        onToggle: () => setSortOrder(sortOrder === "desc" ? "asc" : "desc"),
      }}
      actions={actions}
    />
  );
}

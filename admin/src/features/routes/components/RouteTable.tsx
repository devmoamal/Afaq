import { useState } from "react";
import { useRoutes, useDeleteRoute } from "../hooks/useRoutes";
import { Trip as Route } from "../types";
import { Button } from "@/components/ui/button";
import { Globe, Clock, Pencil, Trash2 } from "lucide-react";
import { Table, Column } from "@/components/Table";
import { useAuthStore } from "@/features/auth/stores/auth.store";

import { useDebounce } from "@/hooks/useDebounce";

interface RouteTableProps {
  onEdit: (route: Route) => void;
  actions?: React.ReactNode;
}

export function RouteTable({ onEdit, actions }: RouteTableProps) {
  const adminUser = useAuthStore((state) => state.adminUser);
  const canManage = adminUser?.role === "Owner" || adminUser?.role === "Admin";

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const debouncedSearch = useDebounce(search, 300);

  const { data: rawData, isLoading, isFetching } = useRoutes(page, 10, debouncedSearch, sortOrder);
  const deleteMutation = useDeleteRoute();

  const data = rawData as any;
  const routes = data?.data as Route[];
  const totalPages = data?.totalPages || 1;

  const columns: Column<Route>[] = [
    {
      header: "ID",
      accessor: (route: Route) => (
        <span className="font-mono text-[10px] text-zinc-400">#{route.id}</span>
      ),
      className: "w-12",
    },
    {
      header: "Route",
      accessor: (route: Route) => (
        <div className="flex items-center gap-3">
          <div className="p-1.5 bg-zinc-50 border border-zinc-100 rounded text-zinc-400">
            <Globe size={14} />
          </div>
          <span className="font-bold text-[13px] text-zinc-900 tracking-tight">
            {route.from} <span className="text-zinc-300 mx-1">→</span>{" "}
            {route.to}
          </span>
        </div>
      ),
    },
    {
      header: "Duration",
      accessor: (route: Route) => (
        <div className="flex items-center gap-2 text-zinc-500">
          <Clock size={12} className="text-zinc-300" />
          <span className="text-[11px] font-bold tracking-tight">
            {route.durationMinutes} Minutes
          </span>
        </div>
      ),
    },
  ];

  if (canManage) {
    columns.push({
      header: "Actions",
      align: "right",
      accessor: (route: Route) => (
        <div className="flex items-center justify-end gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="h-7 w-7 p-0 text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 rounded"
            onClick={() => onEdit(route)}
          >
            <Pencil size={12} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="h-7 w-7 p-0 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded"
            onClick={() => {
              if (confirm("Delete this route?")) deleteMutation.mutate(route.id);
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
      data={routes}
      isLoading={isLoading}
      isFetching={isFetching}
      emptyMessage="No Routes Found"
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
        placeholder: "Search routes...",
      }}
      sort={{
        order: sortOrder,
        onToggle: () => setSortOrder(sortOrder === "desc" ? "asc" : "desc"),
      }}
      actions={actions}
    />
  );
}

import * as React from "react";
import {
  Table as ShadcnTable,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { Search, ArrowUpDown, ChevronUp, ChevronDown } from "lucide-react";

export interface Column<T> {
  header: React.ReactNode;
  accessor?: keyof T | ((item: T) => React.ReactNode);
  className?: string;
  headerClassName?: string;
  align?: "left" | "center" | "right";
}

interface TableProps<T> {
  columns: Column<T>[];
  data: T[] | undefined | null;
  isLoading?: boolean;
  isFetching?: boolean;
  emptyMessage?: string;
  className?: string;
  onRowClick?: (item: T) => void;
  pagination?: {
    page: number;
    totalPages: number;
    onPageChange: (page: number) => void;
  };
  search?: {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
  };
  sort?: {
    order: "asc" | "desc";
    onToggle: () => void;
  };
  statusFilter?: {
    value: string;
    onChange: (value: string) => void;
    options: { label: string; value: string }[];
  };
  actions?: React.ReactNode;
}

export function Table<T>({
  columns,
  data,
  isLoading,
  isFetching,
  emptyMessage = "No records found",
  className,
  onRowClick,
  pagination,
  search,
  sort,
  statusFilter,
  actions,
}: TableProps<T>) {
  const hasData = data && data.length > 0;
  const showLoading = isLoading && !hasData;
  const showFetching = isFetching || (isLoading && hasData);

  return (
    <div className={cn("space-y-3", className)}>
      {/* Table Controls */}
      {(search || sort || statusFilter) && (
        <div className="flex items-center justify-between gap-4">
          {search && (
            <div className="relative flex-1 max-w-sm">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
                size={14}
              />
              <input
                type="text"
                value={search.value}
                onChange={(e) => search.onChange(e.target.value)}
                placeholder={search.placeholder || "Search records..."}
                className="w-full h-9 pl-9 pr-4 bg-white border border-zinc-200 rounded-lg text-[12px] font-medium placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-accent-blue/5 focus:border-accent-blue transition-all"
              />
            </div>
          )}

          <div className="flex items-center gap-2">
            {statusFilter && (
              <select
                value={statusFilter.value}
                onChange={(e) => statusFilter.onChange(e.target.value)}
                className="h-9 px-3 bg-white border border-zinc-200 rounded-lg text-[11px] font-bold text-zinc-600 focus:outline-none focus:ring-2 focus:ring-accent-blue/5 focus:border-accent-blue transition-all"
              >
                <option value="">All Status</option>
                {statusFilter.options.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            )}

            {sort && (
              <button
                onClick={sort.onToggle}
                className="flex items-center gap-2 px-3 h-9 bg-white border border-zinc-200 rounded-lg text-[11px] font-bold text-zinc-600 hover:bg-zinc-50 transition-all active:scale-95"
              >
                {sort.order === "asc" ? (
                  <>
                    <ChevronUp size={14} className="text-accent-blue" />
                    <span>Oldest</span>
                  </>
                ) : (
                  <>
                    <ChevronDown size={14} className="text-accent-blue" />
                    <span>Newest</span>
                  </>
                )}
              </button>
            )}
            {actions}
          </div>
        </div>
      )}

      <div
        className={cn(
          "bg-white border border-border rounded-xl overflow-hidden transition-all relative",
          showFetching && "opacity-60",
        )}
      >
        {/* Fetching Indicator Line */}
        {showFetching && (
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-accent-blue/10 overflow-hidden z-10">
            <div className="h-full bg-accent-blue w-1/3 animate-progress-loop" />
          </div>
        )}

        <ShadcnTable>
          <TableHeader className="bg-white border-b border-zinc-100">
            <TableRow className="hover:bg-transparent border-b border-zinc-100 h-10">
              {columns.map((column: Column<T>, idx: number) => (
                <TableHead
                  key={idx}
                  className={cn(
                    "text-[10px] font-bold text-zinc-400 tracking-tight",
                    column.align === "center" && "text-center",
                    column.align === "right" && "text-right",
                    idx === 0 && "pl-4",
                    idx === columns.length - 1 && "pr-4",
                    column.headerClassName,
                  )}
                >
                  {column.header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {showLoading ? (
              Array.from({ length: 5 }).map((_, rowIdx) => (
                <TableRow key={rowIdx} className="border-zinc-100 h-12">
                  {columns.map((_, colIdx) => (
                    <TableCell
                      key={colIdx}
                      className={
                        colIdx === 0
                          ? "pl-4"
                          : colIdx === columns.length - 1
                            ? "pr-4"
                            : ""
                      }
                    >
                      <div className="h-2 w-full bg-zinc-100 rounded-full animate-pulse" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : !hasData ? (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-32 text-center text-zinc-400 font-bold text-[10px] uppercase tracking-widest"
                >
                  {emptyMessage}
                </TableCell>
              </TableRow>
            ) : Array.isArray(data) ? (
              data.map((item: T, rowIdx: number) => (
                <TableRow
                  key={rowIdx}
                  onClick={() => onRowClick?.(item)}
                  className={cn(
                    "hover:bg-zinc-50/50 border-zinc-100 h-12 transition-colors",
                    onRowClick && "cursor-pointer",
                  )}
                >
                  {columns.map((column: Column<T>, colIdx: number) => (
                    <TableCell
                      key={colIdx}
                      className={cn(
                        column.align === "center" && "text-center",
                        column.align === "right" && "text-right",
                        colIdx === 0 && "pl-4",
                        colIdx === columns.length - 1 && "pr-4",
                        column.className,
                      )}
                    >
                      {typeof column.accessor === "function"
                        ? column.accessor(item)
                        : column.accessor
                          ? (item[column.accessor] as React.ReactNode)
                          : null}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : null}
          </TableBody>
        </ShadcnTable>

        {pagination && pagination.totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-zinc-100 bg-zinc-50/30">
            <p className="text-[10px] font-bold text-zinc-400 tracking-widest uppercase">
              Page {pagination.page} of {pagination.totalPages}
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => pagination.onPageChange(pagination.page - 1)}
                disabled={pagination.page <= 1}
                className="h-7 px-3 rounded border border-zinc-200 bg-white text-[10px] font-bold text-zinc-600 hover:bg-zinc-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Back
              </button>
              <button
                onClick={() => pagination.onPageChange(pagination.page + 1)}
                disabled={pagination.page >= pagination.totalPages}
                className="h-7 px-3 rounded border border-zinc-200 bg-white text-[10px] font-bold text-zinc-600 hover:bg-zinc-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

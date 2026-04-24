import { useState } from "react";
import { useAdmins } from "../hooks/useAdmins";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, Pencil, Ban, Key } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuthStore } from "@/features/auth/stores/auth.store";
import { cn } from "@/lib/utils";
import { useModalStore } from "@/stores/modal.store";
import { CreateAdminForm } from "./CreateAdminForm";
import { EditAdminForm } from "./EditAdminForm";
import { UpdatePasswordForm } from "./UpdatePasswordForm";
import { DeleteAdminConfirm } from "./DeleteAdminConfirm";
import { Table, Column } from "@/components/Table";
import { useDebounce } from "@/hooks/useDebounce";

export function AdminsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const debouncedSearch = useDebounce(search, 300);

  const {
    data: rawAdmins,
    isLoading,
    isFetching,
  } = useAdmins(page, 10, debouncedSearch, sortOrder);
  const adminUser = useAuthStore((state) => state.adminUser);
  const userRole = adminUser?.role || "Booker";
  const openModal = useModalStore((state) => state.openModal);

  const data = rawAdmins as any;
  const admins = data?.data;
  const totalPages = data?.totalPages || 1;

  if (userRole === "Booker") {
    return (
      <div className="flex flex-col items-center justify-center h-[calc(100vh-60px)] space-y-4">
        <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-red-500">
          <Ban size={20} />
        </div>
        <div className="text-center space-y-1">
          <h3 className="text-sm font-bold text-black">Access Denied</h3>
          <p className="text-[11px] text-zinc-400 font-medium max-w-[200px]">
            You do not have permission to access admin management.
          </p>
        </div>
      </div>
    );
  }

  const isOwner = userRole === "Owner";

  const columns: Column<any>[] = [
    {
      header: "ID",
      accessor: (admin) => (
        <span className="font-mono text-[10px] text-zinc-400 font-bold">
          #{admin.id}
        </span>
      ),
      className: "w-12",
    },
    {
      header: "Admin Card",
      accessor: (admin) => (
        <div className="flex items-center gap-2.5">
          <Avatar className="h-8 w-8 border border-zinc-100 bg-white">
            <AvatarFallback className="bg-accent-blue text-white font-bold text-[10px] uppercase">
              {admin.name[0]}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-bold text-[12px] text-black tracking-tight leading-none">
              {admin.name}
            </span>
            <span className="text-[10px] text-zinc-400 font-medium lowercase leading-none mt-1">
              {admin.email}
            </span>
          </div>
        </div>
      ),
      className: "w-[300px]",
    },
    {
      header: "Role",
      align: "center",
      accessor: (admin) => (
        <span
          className={cn(
            "text-[9px] font-bold tracking-widest px-2 py-1 rounded-full leading-none inline-block border",
            admin.role === "Owner"
              ? "bg-zinc-900 text-white border-zinc-900"
              : admin.role === "Admin"
                ? "bg-white text-zinc-600 border-zinc-200"
                : "bg-zinc-50 text-zinc-400 border-zinc-100",
          )}
        >
          {admin.role || "Admin"}
        </span>
      ),
    },
  ];

  if (isOwner) {
    columns.push({
      header: "Controls",
      align: "right",
      accessor: (admin) => (
        <div className="flex items-center justify-end gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 text-zinc-300 hover:text-black hover:bg-zinc-100 rounded-lg transition-all"
            onClick={() =>
              openModal(<EditAdminForm admin={admin} />, {
                title: "Modify administrator",
              })
            }
          >
            <Pencil size={12} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 text-zinc-300 hover:text-accent-blue hover:bg-blue-50 rounded-lg transition-all"
            onClick={() =>
              openModal(<UpdatePasswordForm admin={admin} />, {
                title: "Change Password",
              })
            }
          >
            <Key size={12} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 text-zinc-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
            onClick={() =>
              openModal(<DeleteAdminConfirm adminId={admin.id} />, {
                title: "Delete administrator?",
                maxWidth: "xs",
              })
            }
          >
            <Trash2 size={12} />
          </Button>
        </div>
      ),
    });
  }

  return (
    <div className="space-y-6 animate-fade-in px-4 py-8 h-full">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-0.5">
          <h1 className="text-2xl font-bold text-black tracking-tight leading-none">
            Admins
          </h1>
        </div>

        <div className="flex items-center gap-2"></div>
      </header>

      <Table
        columns={columns}
        data={admins}
        isLoading={isLoading}
        isFetching={isFetching}
        emptyMessage="No administrators found"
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
          placeholder: "Search by name or email...",
        }}
        sort={{
          order: sortOrder,
          onToggle: () => setSortOrder(sortOrder === "desc" ? "asc" : "desc"),
        }}
        actions={
          isOwner && (
            <Button
              size="sm"
              className="h-9 px-4 bg-accent-blue text-white hover:bg-accent-blue/90 font-bold text-[11px] gap-2 rounded-lg active:scale-95 transition-all"
              onClick={() =>
                openModal(<CreateAdminForm />, { title: "New administrator" })
              }
            >
              <Plus size={14} /> Add Admin
            </Button>
          )
        }
      />
    </div>
  );
}

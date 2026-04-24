import { useState } from "react";
import { RouteTable } from "./RouteTable";
import { RouteForm } from "./RouteForm";
import { useCreateRoute, useUpdateRoute } from "../hooks/useRoutes";
import { Trip as Route, CreateTripPayload as CreateRoutePayload } from "../types";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useAuthStore } from "@/features/auth/stores/auth.store";

export function RoutesPage() {
  const adminUser = useAuthStore((state) => state.adminUser);
  const canManage = adminUser?.role === "Owner" || adminUser?.role === "Admin";

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingRoute, setEditingRoute] = useState<Route | null>(null);

  const createMutation = useCreateRoute();
  const updateMutation = useUpdateRoute();

  const handleCreate = (data: CreateRoutePayload) => {
    createMutation.mutate(data, {
      onSuccess: () => setIsCreateOpen(false),
    });
  };

  const handleUpdate = (data: CreateRoutePayload) => {
    if (editingRoute) {
      updateMutation.mutate(
        { id: editingRoute.id, data },
        {
          onSuccess: () => setEditingRoute(null),
        },
      );
    }
  };

  return (
    <div className="space-y-6 animate-fade-in px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-0.5">
          <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">
            Routes
          </h1>
        </div>

        <div className="flex items-center gap-2"></div>
      </div>

      <RouteTable
        onEdit={setEditingRoute}
        actions={
          canManage && (
            <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
              <DialogTrigger asChild>
                <Button
                  size="sm"
                  className="h-9 px-4 bg-accent-blue text-white hover:bg-accent-blue/90 font-bold text-[11px] gap-2 rounded-lg active:scale-95 transition-all"
                >
                  <Plus size={14} /> Create Route
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-sm bg-white border-zinc-200 p-0 rounded-xl overflow-hidden shadow-2xl">
                <DialogHeader className="p-4 border-b border-zinc-100">
                  <DialogTitle className="text-sm font-bold text-zinc-900">
                    Create New Route
                  </DialogTitle>
                </DialogHeader>
                <div className="p-4">
                  <RouteForm
                    onSubmit={handleCreate}
                    loading={createMutation.isPending}
                  />
                </div>
              </DialogContent>
            </Dialog>
          )
        }
      />

      <Dialog
        open={!!editingRoute}
        onOpenChange={(open) => !open && setEditingRoute(null)}
      >
        <DialogContent className="sm:max-w-sm bg-white border-zinc-200 p-0 rounded-xl overflow-hidden shadow-2xl">
          <DialogHeader className="p-4 border-b border-zinc-100">
            <DialogTitle className="text-sm font-bold text-zinc-900">
              Modify Vector Route
            </DialogTitle>
          </DialogHeader>
          <div className="p-4">
            {editingRoute && (
              <RouteForm
                initialValues={editingRoute}
                onSubmit={handleUpdate}
                loading={updateMutation.isPending}
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

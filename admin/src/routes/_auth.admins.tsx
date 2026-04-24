import { createFileRoute } from "@tanstack/react-router";
import { AdminsPage } from "@/features/admins/components/AdminsPage";

import { RoleGuard } from "@/components/RoleGuard";

export const Route = createFileRoute("/_auth/admins")({
  component: () => (
    <RoleGuard allowedRoles={["Owner"]}>
      <AdminsPage />
    </RoleGuard>
  ),
});

import { createFileRoute } from "@tanstack/react-router";
import { DashboardPage } from "@/features/analytics/components/DashboardPage";
import { RoleGuard } from "@/components/RoleGuard";

export const Route = createFileRoute("/_auth/dashboard")({
  component: () => (
    <RoleGuard allowedRoles={["Owner", "Admin"]}>
      <DashboardPage />
    </RoleGuard>
  ),
});

import { createFileRoute } from "@tanstack/react-router";
import { RoutesPage } from "@/features/routes/components/RoutesPage";
import { RoleGuard } from "@/components/RoleGuard";

export const Route = createFileRoute("/_auth/routes")({
  component: () => (
    <RoleGuard allowedRoles={["Owner", "Admin", "Booker"]}>
      <RoutesPage />
    </RoleGuard>
  ),
});

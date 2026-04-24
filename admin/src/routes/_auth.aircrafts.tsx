import { createFileRoute } from "@tanstack/react-router";
import { AircraftsPage } from "@/features/aircrafts/components/AircraftsPage";

import { RoleGuard } from "@/components/RoleGuard";

export const Route = createFileRoute("/_auth/aircrafts")({
  component: () => (
    <RoleGuard allowedRoles={["Owner", "Admin"]}>
      <AircraftsPage />
    </RoleGuard>
  ),
});

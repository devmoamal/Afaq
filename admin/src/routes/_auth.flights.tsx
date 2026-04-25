import { createFileRoute } from "@tanstack/react-router";
import { FlightsPage } from "@/features/flights/components/FlightsPage";

import { RoleGuard } from "@/components/RoleGuard";

export const Route = createFileRoute("/_auth/flights")({
  component: () => (
    <RoleGuard allowedRoles={["Owner", "Admin", "Booker"]}>
      <FlightsPage />
    </RoleGuard>
  ),
});

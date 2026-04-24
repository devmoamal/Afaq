import { createFileRoute } from "@tanstack/react-router";
import { SettingsPage } from "@/features/settings/components/SettingsPage";

import { RoleGuard } from "@/components/RoleGuard";

export const Route = createFileRoute("/_auth/settings")({
  component: () => (
    <RoleGuard allowedRoles={["Owner", "Admin"]}>
      <SettingsPage />
    </RoleGuard>
  ),
});

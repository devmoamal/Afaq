import { createFileRoute } from "@tanstack/react-router";
import { AdminsPage } from "@/features/admins/components/AdminsPage";

export const Route = createFileRoute("/_auth/admins")({
  component: AdminsPage,
});

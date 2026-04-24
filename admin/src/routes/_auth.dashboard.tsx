import { createFileRoute } from "@tanstack/react-router";
import { DashboardPage } from "@/features/analytics/components/DashboardPage";

export const Route = createFileRoute("/_auth/dashboard")({
  component: DashboardPage,
});

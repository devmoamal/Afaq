import { createFileRoute } from "@tanstack/react-router";
import { TicketsPage } from "@/features/tickets/components/TicketsPage";

export const Route = createFileRoute("/_auth/tickets")({
  component: TicketsPage,
});

import { createFileRoute } from "@tanstack/react-router";
import { TicketsPage } from "@/pages/TicketsPage";

export const Route = createFileRoute("/_auth/tickets")({
  component: TicketsPage,
});

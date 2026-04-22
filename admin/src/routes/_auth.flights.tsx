import { createFileRoute } from "@tanstack/react-router";
import { FlightsPage } from "@/pages/FlightsPage";

export const Route = createFileRoute("/_auth/flights")({
  component: FlightsPage,
});

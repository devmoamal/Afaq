import { createFileRoute } from "@tanstack/react-router";
import { TripsPage } from "@/pages/TripsPage";

export const Route = createFileRoute("/_auth/trips")({
  component: TripsPage,
});

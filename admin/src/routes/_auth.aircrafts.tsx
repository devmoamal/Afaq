import { createFileRoute } from "@tanstack/react-router";
import { AircraftsPage } from "@/pages/AircraftsPage";

export const Route = createFileRoute("/_auth/aircrafts")({
  component: AircraftsPage,
});

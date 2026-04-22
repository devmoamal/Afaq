import { createFileRoute } from "@tanstack/react-router";
import { BookingsPage } from "@/pages/BookingsPage";

export const Route = createFileRoute("/_auth/bookings")({
  component: BookingsPage,
});

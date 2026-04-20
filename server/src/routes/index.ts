import { Hono } from "hono";
import authRouter from "@/routes/auth.route";
import aircraftRouter from "@/routes/aircraft.route";
import flightRouter from "@/routes/flight.route";
import { publicFlightRouter, adminFlightInstanceRouter } from "@/routes/flightInstance.route";
import { publicBookingRouter, adminBookingRouter } from "@/routes/booking.route";
import ticketRouter from "@/routes/ticket.route";

const router = new Hono();

// Auth
router.route("/admin", authRouter);

// Admin — Aircrafts
router.route("/admin/aircrafts", aircraftRouter);

// Admin — Flights
router.route("/admin/flights", flightRouter);

// Admin — Flight Instances
router.route("/admin/flight-instances", adminFlightInstanceRouter);

// Admin — Bookings
router.route("/admin/bookings", adminBookingRouter);

// Admin — Tickets
router.route("/admin/tickets", ticketRouter);

// Public — Flight Search
router.route("/public", publicFlightRouter);

// Public — Book
router.route("/public", publicBookingRouter);

export default router;

import { Hono } from "hono";
import authRouter from "./auth.route";
import aircraftRouter from "./aircraft.route";
import tripRouter from "./trip.route";
import flightRouter from "./flight.route";
import bookingRouter from "./booking.route";
import ticketRouter from "./ticket.route";
import adminManagementRouter from "./admin.route";
import settingsRouter from "./settings.route";
import analyticsRouter from "./analytics.route";

const adminRouter = new Hono();

adminRouter.route("/", authRouter);
adminRouter.route("/aircrafts", aircraftRouter);
adminRouter.route("/trips", tripRouter);
adminRouter.route("/flights", flightRouter);
adminRouter.route("/bookings", bookingRouter);
adminRouter.route("/tickets", ticketRouter);
adminRouter.route("/admins", adminManagementRouter);
adminRouter.route("/settings", settingsRouter);
adminRouter.route("/analytics", analyticsRouter);

export default adminRouter;

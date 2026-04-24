import { Hono } from "hono";
import authRouter from "./auth.route";
import aircraftRouter from "./aircraft.route";
import routeRouter from "./route.route";
import flightRouter from "./flight.route";
import bookingRouter from "./booking.route";
import ticketRouter from "./ticket.route";
import adminManagementRouter from "./admin.route";
import settingsRouter from "./settings.route";
import analyticsRouter from "./analytics.route";
import { authMiddleware } from "@/middlewares/auth.middleware";
import { roleGuard } from "@/middlewares/roleGuard.middleware";

const adminRouter = new Hono();

adminRouter.route("/auth", authRouter);
adminRouter.route("/aircrafts", aircraftRouter);
adminRouter.route("/routes", routeRouter);
adminRouter.route("/flights", flightRouter);
adminRouter.route("/bookings", bookingRouter);
adminRouter.route("/tickets", ticketRouter);
adminRouter.route("/admins", adminManagementRouter);
adminRouter.route("/settings", settingsRouter);
adminRouter.route("/analytics", analyticsRouter);

export default adminRouter;

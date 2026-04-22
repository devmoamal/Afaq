import { Hono } from "hono";
import flightRouter from "./flight.route";
import bookingRouter from "./booking.route";

const publicRouter = new Hono();

publicRouter.route("/", flightRouter);
publicRouter.route("/", bookingRouter);

export default publicRouter;

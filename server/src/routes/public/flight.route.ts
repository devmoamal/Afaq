import { Hono } from "hono";
import { validateQuery } from "@/middlewares/validate.middleware";
import { flightService } from "@/services/flight.service";
import { searchFlightsSchema } from "@afaq/shared";
import Response from "@/lib/response";

const publicFlightRouter = new Hono();

publicFlightRouter.get("/flights", validateQuery(searchFlightsSchema), async (c) => {
  const { origin, destination, date } = c.req.valid("query");
  const data = await flightService.searchPublic(origin, destination, date);
  return Response.success(c, data);
});

export default publicFlightRouter;

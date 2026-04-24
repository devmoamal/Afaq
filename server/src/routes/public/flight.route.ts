import { Hono } from "hono";
import { validateQuery } from "@/middlewares/validate.middleware";
import { flightService } from "@/services/flight.service";
import { searchFlightsSchema } from "@afaq/shared";
import Response from "@/lib/response";

const publicFlightRouter = new Hono();

publicFlightRouter.get("/flights", validateQuery(searchFlightsSchema), async (c) => {
  const { from, to, date } = c.req.valid("query");
  const data = await flightService.searchPublic(from, to, date);
  return Response.success(c, data);
});

export default publicFlightRouter;

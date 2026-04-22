import { Hono } from "hono";
import { validateBody, validateParams } from "@/middlewares/validate.middleware";
import { authMiddleware } from "@/middlewares/auth.middleware";
import { flightService } from "@/services/flight.service";
import { createFlightSchema, updateFlightSchema, idParamSchema } from "@afaq/shared";
import Response from "@/lib/response";

const adminFlightRouter = new Hono();

adminFlightRouter.use("*", authMiddleware);

adminFlightRouter.get("/", async (c) => {
  const data = await flightService.getAll();
  return Response.success(c, data);
});

adminFlightRouter.get("/:id", validateParams(idParamSchema), async (c) => {
  const { id } = c.req.valid("param");
  const data = await flightService.getById(id);
  return Response.success(c, data);
});

adminFlightRouter.post("/", validateBody(createFlightSchema), async (c) => {
  const body = c.req.valid("json");
  const data = await flightService.create(body);
  return Response.success(c, data, "Flight created", 201);
});

adminFlightRouter.patch(
  "/:id",
  validateParams(idParamSchema),
  validateBody(updateFlightSchema),
  async (c) => {
    const { id } = c.req.valid("param");
    const body = c.req.valid("json");
    const data = await flightService.update(id, body);
    return Response.success(c, data, "Flight updated");
  },
);

adminFlightRouter.delete("/:id", validateParams(idParamSchema), async (c) => {
  const { id } = c.req.valid("param");
  await flightService.delete(id);
  return Response.empty(c, 204);
});

export default adminFlightRouter;

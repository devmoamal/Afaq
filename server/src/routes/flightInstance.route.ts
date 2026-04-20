import { Hono } from "hono";
import { validateBody, validateParams, validateQuery } from "@/middlewares/validate.middleware";
import { authMiddleware } from "@/middlewares/auth.middleware";
import { flightInstanceService } from "@/services/flightInstance.service";
import { createFlightInstanceSchema, updateFlightInstanceSchema, searchFlightsSchema } from "@afaq/shared";
import { z } from "zod";
import Response from "@/lib/response";

const idParamSchema = z.object({ id: z.string().transform(Number) });

// ─── Public ───────────────────────────────────────────────────────────────────

export const publicFlightRouter = new Hono();

publicFlightRouter.get("/flights", validateQuery(searchFlightsSchema), async (c) => {
  const { origin, destination, date } = c.req.valid("query");
  const data = await flightInstanceService.searchPublic(origin, destination, date);
  return Response.success(c, data);
});

// ─── Admin ────────────────────────────────────────────────────────────────────

export const adminFlightInstanceRouter = new Hono();

adminFlightInstanceRouter.use("*", authMiddleware);

adminFlightInstanceRouter.get("/", async (c) => {
  const data = await flightInstanceService.getAll();
  return Response.success(c, data);
});

adminFlightInstanceRouter.get("/:id", validateParams(idParamSchema), async (c) => {
  const { id } = c.req.valid("param");
  const data = await flightInstanceService.getById(id);
  return Response.success(c, data);
});

adminFlightInstanceRouter.post("/", validateBody(createFlightInstanceSchema), async (c) => {
  const body = c.req.valid("json");
  const data = await flightInstanceService.create(body);
  return Response.success(c, data, "Flight instance created", 201);
});

adminFlightInstanceRouter.patch(
  "/:id",
  validateParams(idParamSchema),
  validateBody(updateFlightInstanceSchema),
  async (c) => {
    const { id } = c.req.valid("param");
    const body = c.req.valid("json");
    const data = await flightInstanceService.update(id, body);
    return Response.success(c, data, "Flight instance updated");
  },
);

adminFlightInstanceRouter.delete("/:id", validateParams(idParamSchema), async (c) => {
  const { id } = c.req.valid("param");
  await flightInstanceService.delete(id);
  return Response.empty(c, 204);
});

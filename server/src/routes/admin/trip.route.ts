import { Hono } from "hono";
import { validateBody, validateParams } from "@/middlewares/validate.middleware";
import { authMiddleware } from "@/middlewares/auth.middleware";
import { tripService } from "@/services/trip.service";
import { createTripSchema, updateTripSchema, idParamSchema } from "@afaq/shared";
import Response from "@/lib/response";

const adminTripRouter = new Hono();

adminTripRouter.use("*", authMiddleware);

adminTripRouter.get("/", async (c) => {
  const data = await tripService.getAll();
  return Response.success(c, data);
});

adminTripRouter.get("/:id", validateParams(idParamSchema), async (c) => {
  const { id } = c.req.valid("param");
  const data = await tripService.getById(id);
  return Response.success(c, data);
});

adminTripRouter.post("/", validateBody(createTripSchema), async (c) => {
  const body = c.req.valid("json");
  const data = await tripService.create(body);
  return Response.success(c, data, "Trip created", 201);
});

adminTripRouter.patch("/:id", validateParams(idParamSchema), validateBody(updateTripSchema), async (c) => {
  const { id } = c.req.valid("param");
  const body = c.req.valid("json");
  const data = await tripService.update(id, body);
  return Response.success(c, data, "Trip updated");
});

adminTripRouter.delete("/:id", validateParams(idParamSchema), async (c) => {
  const { id } = c.req.valid("param");
  await tripService.delete(id);
  return Response.empty(c, 204);
});

export default adminTripRouter;

import { Hono } from "hono";
import { validateBody, validateParams } from "@/middlewares/validate.middleware";
import { authMiddleware } from "@/middlewares/auth.middleware";
import { aircraftService } from "@/services/aircraft.service";
import { createAircraftSchema, updateAircraftSchema } from "@afaq/shared";
import { z } from "zod";
import Response from "@/lib/response";

const router = new Hono();

router.use("*", authMiddleware);

const idParamSchema = z.object({ id: z.string().transform(Number) });

router.get("/", async (c) => {
  const data = await aircraftService.getAll();
  return Response.success(c, data);
});

router.get("/:id", validateParams(idParamSchema), async (c) => {
  const { id } = c.req.valid("param");
  const data = await aircraftService.getById(id);
  return Response.success(c, data);
});

router.post("/", validateBody(createAircraftSchema), async (c) => {
  const body = c.req.valid("json");
  const data = await aircraftService.create(body);
  return Response.success(c, data, "Aircraft created", 201);
});

router.patch("/:id", validateParams(idParamSchema), validateBody(updateAircraftSchema), async (c) => {
  const { id } = c.req.valid("param");
  const body = c.req.valid("json");
  const data = await aircraftService.update(id, body);
  return Response.success(c, data, "Aircraft updated");
});

router.delete("/:id", validateParams(idParamSchema), async (c) => {
  const { id } = c.req.valid("param");
  await aircraftService.delete(id);
  return Response.empty(c, 204);
});

export default router;

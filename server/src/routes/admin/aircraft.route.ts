import { Hono } from "hono";
import {
  validateBody,
  validateParams,
} from "@/middlewares/validate.middleware";
import { authMiddleware } from "@/middlewares/auth.middleware";
import { roleGuard } from "@/middlewares/roleGuard.middleware";
import { aircraftService } from "@/services/aircraft.service";
import {
  createAircraftSchema,
  updateAircraftSchema,
  idParamSchema,
} from "@afaq/shared";
import Response from "@/lib/response";

const adminAircraftRouter = new Hono();

adminAircraftRouter.use("*", authMiddleware);
adminAircraftRouter.use("*", roleGuard(["Owner", "Admin"]));

adminAircraftRouter.get("/", async (c) => {
  const page = parseInt(c.req.query("page") || "1");
  const limit = parseInt(c.req.query("limit") || "10");
  const search = c.req.query("search");
  const sortOrder = (c.req.query("sortOrder") as "asc" | "desc") || "desc";

  const data = await aircraftService.getAll(page, limit, search, sortOrder);
  return Response.success(c, data);
});

adminAircraftRouter.get("/:id", validateParams(idParamSchema), async (c) => {
  const { id } = c.req.valid("param");
  const data = await aircraftService.getById(id);
  return Response.success(c, data);
});

adminAircraftRouter.post("/", validateBody(createAircraftSchema), async (c) => {
  const body = c.req.valid("json");
  const data = await aircraftService.create(body);
  return Response.success(c, data, "Aircraft created", 201);
});

adminAircraftRouter.patch(
  "/:id",
  validateParams(idParamSchema),
  validateBody(updateAircraftSchema),
  async (c) => {
    const { id } = c.req.valid("param");
    const body = c.req.valid("json");
    const data = await aircraftService.update(id, body);
    return Response.success(c, data, "Aircraft updated");
  },
);

adminAircraftRouter.delete("/:id", validateParams(idParamSchema), async (c) => {
  const { id } = c.req.valid("param");
  await aircraftService.delete(id);
  return Response.empty(c, 204);
});

export default adminAircraftRouter;

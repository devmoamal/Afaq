import { Hono } from "hono";
import {
  validateBody,
  validateParams,
} from "@/middlewares/validate.middleware";
import { authMiddleware } from "@/middlewares/auth.middleware";
import { roleGuard } from "@/middlewares/roleGuard.middleware";
import { routeService } from "@/services/route.service";
import {
  createTripSchema,
  updateTripSchema,
  idParamSchema,
} from "@afaq/shared";
import Response from "@/lib/response";

const adminRouteRouter = new Hono();

adminRouteRouter.use("*", authMiddleware);

adminRouteRouter.get("/", async (c) => {
  const page = parseInt(c.req.query("page") || "1");
  const limit = parseInt(c.req.query("limit") || "10");
  const search = c.req.query("search");
  const sortOrder = (c.req.query("sortOrder") as "asc" | "desc") || "desc";

  const data = await routeService.getAll(page, limit, search, sortOrder);
  return Response.success(c, data);
});

adminRouteRouter.get("/:id", validateParams(idParamSchema), async (c) => {
  const { id } = c.req.valid("param");
  const data = await routeService.getById(id);
  return Response.success(c, data);
});

adminRouteRouter.post(
  "/",
  roleGuard(["Owner", "Admin"]),
  validateBody(createTripSchema),
  async (c) => {
    const body = c.req.valid("json");
    const data = await routeService.create(body);
    return Response.success(c, data, "Route created", 201);
  },
);

adminRouteRouter.patch(
  "/:id",
  roleGuard(["Owner", "Admin"]),
  validateParams(idParamSchema),
  validateBody(updateTripSchema),
  async (c) => {
    const { id } = c.req.valid("param");
    const body = c.req.valid("json");
    const data = await routeService.update(id, body);
    return Response.success(c, data, "Route updated");
  },
);

adminRouteRouter.delete(
  "/:id",
  roleGuard(["Owner", "Admin"]),
  validateParams(idParamSchema),
  async (c) => {
    const { id } = c.req.valid("param");
    await routeService.delete(id);
    return Response.empty(c, 204);
  },
);

export default adminRouteRouter;

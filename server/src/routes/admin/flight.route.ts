import { Hono } from "hono";
import {
  validateBody,
  validateParams,
} from "@/middlewares/validate.middleware";
import { authMiddleware } from "@/middlewares/auth.middleware";
import { roleGuard } from "@/middlewares/roleGuard.middleware";
import { flightService } from "@/services/flight.service";
import {
  createFlightSchema,
  updateFlightSchema,
  idParamSchema,
  type FlightStatus,
} from "@afaq/shared";
import Response from "@/lib/response";

const adminFlightRouter = new Hono();

adminFlightRouter.use("*", authMiddleware);

adminFlightRouter.get("/", async (c) => {
  const page = parseInt(c.req.query("page") || "1");
  const limit = parseInt(c.req.query("limit") || "10");
  const search = c.req.query("search");
  const sortOrder = (c.req.query("sortOrder") as "asc" | "desc") || "desc";
  const status = c.req.query("status");

  const data = await flightService.getAll(page, limit, search, sortOrder, status as FlightStatus);
  return Response.success(c, data);
});

adminFlightRouter.get("/:id", validateParams(idParamSchema), async (c) => {
  const { id } = c.req.valid("param");
  const data = await flightService.getById(id);
  return Response.success(c, data);
});

adminFlightRouter.post(
  "/",
  roleGuard(["Owner", "Admin"]),
  validateBody(createFlightSchema),
  async (c) => {
    const body = c.req.valid("json");
    const data = await flightService.create(body);
    return Response.success(c, data, "Flight created", 201);
  },
);

adminFlightRouter.patch(
  "/:id",
  roleGuard(["Owner", "Admin"]),
  validateParams(idParamSchema),
  validateBody(updateFlightSchema),
  async (c) => {
    const { id } = c.req.valid("param");
    const body = c.req.valid("json");
    const data = await flightService.update(id, body);
    return Response.success(c, data, "Flight updated");
  },
);

adminFlightRouter.delete(
  "/:id",
  roleGuard(["Owner", "Admin"]),
  validateParams(idParamSchema),
  async (c) => {
    const { id } = c.req.valid("param");
    await flightService.delete(id);
    return Response.empty(c, 204);
  },
);

export default adminFlightRouter;

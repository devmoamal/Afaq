import { Hono } from "hono";
import {
  validateBody,
  validateParams,
  validateQuery,
} from "@/middlewares/validate.middleware";
import { authMiddleware } from "@/middlewares/auth.middleware";
import { roleGuard } from "@/middlewares/roleGuard.middleware";
import { bookingService } from "@/services/booking.service";
import { createBookingSchema, paginationSchema, idParamSchema } from "@afaq/shared";
import Response from "@/lib/response";

const adminBookingRouter = new Hono();

adminBookingRouter.use("*", authMiddleware);
adminBookingRouter.use("*", roleGuard(["Owner", "Admin", "Booker"]));

adminBookingRouter.get("/", validateQuery(paginationSchema), async (c) => {
  const { page, limit, search, sortOrder } = c.req.valid("query");
  const data = await bookingService.getAll(page, limit, search, sortOrder);
  return Response.success(c, data);
});

adminBookingRouter.get("/:id", validateParams(idParamSchema), async (c) => {
  const { id } = c.req.valid("param");
  const data = await bookingService.getById(id);
  return Response.success(c, data);
});

adminBookingRouter.get("/:id/tickets", validateParams(idParamSchema), async (c) => {
  const { id } = c.req.valid("param");
  const data = await bookingService.getTickets(id);
  return Response.success(c, data);
});

adminBookingRouter.post("/", validateBody(createBookingSchema), async (c) => {
  const body = c.req.valid("json");
  const data = await bookingService.create(body);
  return Response.success(c, data, "Booking created", 201);
});

export default adminBookingRouter;

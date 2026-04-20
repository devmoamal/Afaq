import { Hono } from "hono";
import { validateBody, validateQuery } from "@/middlewares/validate.middleware";
import { authMiddleware } from "@/middlewares/auth.middleware";
import { bookingService } from "@/services/booking.service";
import { createBookingSchema, paginationSchema } from "@afaq/shared";
import Response from "@/lib/response";

// ─── Public ───────────────────────────────────────────────────────────────────

export const publicBookingRouter = new Hono();

publicBookingRouter.post("/book", validateBody(createBookingSchema), async (c) => {
  const body = c.req.valid("json");
  const result = await bookingService.book(body);
  return Response.success(c, result, "Booking confirmed", 201);
});

// ─── Admin ────────────────────────────────────────────────────────────────────

export const adminBookingRouter = new Hono();

adminBookingRouter.use("*", authMiddleware);

adminBookingRouter.get("/", validateQuery(paginationSchema), async (c) => {
  const { page, limit } = c.req.valid("query");
  const data = await bookingService.getAll(page, limit);
  return Response.success(c, data);
});

import { Hono } from "hono";
import { validateBody } from "@/middlewares/validate.middleware";
import { bookingService } from "@/services/booking.service";
import { createBookingSchema } from "@afaq/shared";
import Response from "@/lib/response";

const publicBookingRouter = new Hono();

publicBookingRouter.post("/book", validateBody(createBookingSchema), async (c) => {
  const body = c.req.valid("json");
  const result = await bookingService.book(body);
  return Response.success(c, result, "Booking confirmed", 201);
});

export default publicBookingRouter;

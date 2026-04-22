import { Hono } from "hono";
import { validateQuery } from "@/middlewares/validate.middleware";
import { authMiddleware } from "@/middlewares/auth.middleware";
import { bookingService } from "@/services/booking.service";
import { paginationSchema } from "@afaq/shared";
import Response from "@/lib/response";

const adminBookingRouter = new Hono();

adminBookingRouter.use("*", authMiddleware);

adminBookingRouter.get("/", validateQuery(paginationSchema), async (c) => {
  const { page, limit } = c.req.valid("query");
  const data = await bookingService.getAll(page, limit);
  return Response.success(c, data);
});

export default adminBookingRouter;

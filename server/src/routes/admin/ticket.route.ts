import { Hono } from "hono";
import {
  validateParams,
  validateQuery,
} from "@/middlewares/validate.middleware";
import { authMiddleware } from "@/middlewares/auth.middleware";
import { roleGuard } from "@/middlewares/roleGuard.middleware";
import { ticketService } from "@/services/ticket.service";
import { paginationSchema, idParamSchema } from "@afaq/shared";
import Response from "@/lib/response";

const adminTicketRouter = new Hono();

adminTicketRouter.use("*", authMiddleware);
adminTicketRouter.use("*", roleGuard(["Owner", "Admin", "Booker"]));

adminTicketRouter.get("/", validateQuery(paginationSchema), async (c) => {
  const { page, limit, search, sortOrder, status } = c.req.valid("query");
  const data = await ticketService.getAll(page, limit, search, sortOrder, status);
  return Response.success(c, data);
});

adminTicketRouter.patch(
  "/:id/cancel",
  roleGuard(["Owner", "Admin"]), // Only Owner/Admin can cancel?
  validateParams(idParamSchema),
  async (c) => {
    const { id } = c.req.valid("param");
    const data = await ticketService.cancel(id);
    return Response.success(c, data, "Ticket cancelled");
  },
);

export default adminTicketRouter;

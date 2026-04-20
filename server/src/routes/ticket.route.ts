import { Hono } from "hono";
import { validateParams, validateQuery } from "@/middlewares/validate.middleware";
import { authMiddleware } from "@/middlewares/auth.middleware";
import { ticketService } from "@/services/ticket.service";
import { paginationSchema } from "@afaq/shared";
import { z } from "zod";
import Response from "@/lib/response";

const router = new Hono();

router.use("*", authMiddleware);

const idParamSchema = z.object({ id: z.string().transform(Number) });

router.get("/", validateQuery(paginationSchema), async (c) => {
  const { page, limit } = c.req.valid("query");
  const data = await ticketService.getAll(page, limit);
  return Response.success(c, data);
});

router.patch("/:id/cancel", validateParams(idParamSchema), async (c) => {
  const { id } = c.req.valid("param");
  const data = await ticketService.cancel(id);
  return Response.success(c, data, "Ticket cancelled");
});

export default router;

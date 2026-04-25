import { Hono } from "hono";
import { analyticsService } from "@/services/analytics.service";
import Response from "@/lib/response";
import { authMiddleware } from "@/middlewares/auth.middleware";
import { roleGuard } from "@/middlewares/roleGuard.middleware";

const analyticsRouter = new Hono();

analyticsRouter.get(
  "/stats",
  authMiddleware,
  roleGuard(["Owner", "Admin"]),
  async (c) => {
    const result = await analyticsService.getDashboardStats();
    return Response.success(c, result);
  }
);

export default analyticsRouter;

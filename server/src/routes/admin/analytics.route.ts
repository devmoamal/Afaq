import { Hono } from "hono";
import { analyticsService } from "@/services/analytics.service";
import Response from "@/lib/response";

const analyticsRouter = new Hono();

analyticsRouter.get("/stats", async (c) => {
  const result = await analyticsService.getDashboardStats();
  return Response.success(c, result);
});

export default analyticsRouter;

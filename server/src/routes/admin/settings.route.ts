import { Hono } from "hono";
import { settingsService } from "@/services/settings.service";
import Response from "@/lib/response";

const settingsRouter = new Hono();

settingsRouter.get("/", async (c) => {
  const result = await settingsService.getSettings();
  return Response.success(c, result);
});

settingsRouter.patch("/", async (c) => {
  const body = await c.req.json();
  const result = await settingsService.updateSettings(body);
  return Response.success(c, result, "Settings updated");
});

export default settingsRouter;

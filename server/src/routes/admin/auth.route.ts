import { Hono } from "hono";
import { validateBody } from "@/middlewares/validate.middleware";
import { authService } from "@/services/auth.service";
import { adminLoginSchema } from "@afaq/shared";
import Response from "@/lib/response";

const adminAuthRouter = new Hono();

adminAuthRouter.post("/login", validateBody(adminLoginSchema), async (c) => {
  const body = c.req.valid("json");
  const result = await authService.login(body.email, body.password);
  return Response.success(c, result, "Login successful");
});

export default adminAuthRouter;

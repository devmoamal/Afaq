import { Hono } from "hono";
import { adminService } from "@/services/admin.service";
import Response from "@/lib/response";

const adminManagementRouter = new Hono();

adminManagementRouter.get("/", async (c) => {
  const page = parseInt(c.req.query("page") || "1");
  const limit = parseInt(c.req.query("limit") || "10");
  const search = c.req.query("search");
  const sortOrder = (c.req.query("sortOrder") as "asc" | "desc") || "desc";

  const result = await adminService.getAll(page, limit, search, sortOrder);
  return Response.success(c, result);
});

adminManagementRouter.get("/:id", async (c) => {
  const id = parseInt(c.req.param("id"));
  const result = await adminService.getById(id);
  return Response.success(c, result);
});

adminManagementRouter.post("/", async (c) => {
  const body = await c.req.json();
  const result = await adminService.create(body);
  return Response.success(c, result, "Admin created");
});

adminManagementRouter.patch("/:id", async (c) => {
  const id = parseInt(c.req.param("id"));
  const body = await c.req.json();
  const result = await adminService.update(id, body);
  return Response.success(c, result, "Admin updated");
});

adminManagementRouter.delete("/:id", async (c) => {
  const id = parseInt(c.req.param("id"));
  const result = await adminService.delete(id);
  return Response.success(c, result, "Admin deleted");
});

export default adminManagementRouter;

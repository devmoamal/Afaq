import { MiddlewareHandler } from "hono";
import { AuthorizationError } from "@/lib/error";
import { AdminRole } from "@afaq/shared";

/**
 * Middleware to restrict access to specific administrator roles.
 * @param roles Array of allowed roles: "Owner" | "Admin" | "Booker"
 */
export const roleGuard =
  (roles: AdminRole[]): MiddlewareHandler =>
  async (c, next) => {
    const admin = c.get("admin");
    console.log(admin);

    if (!admin || !roles.includes(admin.role)) {
      throw new AuthorizationError(
        "Access denied: insufficient permissions for this operation",
      );
    }

    await next();
  };

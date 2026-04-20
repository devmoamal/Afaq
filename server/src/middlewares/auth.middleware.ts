import { AuthorizationError } from "@/lib/error";
import { verifyToken } from "@/lib/jwt";
import type { MiddlewareHandler } from "hono";

export const authMiddleware: MiddlewareHandler = async (c, next) => {
  const header = c.req.header("Authorization");
  if (!header || !header.startsWith("Bearer ")) {
    throw new AuthorizationError("Missing or invalid authorization header");
  }

  const token = header.slice(7);
  try {
    const payload = verifyToken(token);
    c.set("admin", payload);
  } catch {
    throw new AuthorizationError("Invalid or expired token");
  }

  await next();
};

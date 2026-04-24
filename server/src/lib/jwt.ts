import jwt from "jsonwebtoken";
import { env } from "@/config/env.config";
import { AdminRole } from "@afaq/shared";

export type JwtPayload = {
  id: number;
  email: string;
  name: string;
  role: AdminRole;
};

export const signToken = (payload: JwtPayload): string => {
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn: "7d" });
};

export const verifyToken = (token: string): JwtPayload => {
  return jwt.verify(token, env.JWT_SECRET) as JwtPayload;
};

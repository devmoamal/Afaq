import jwt from "jsonwebtoken";
import { env } from "@/config/env.config";

export type JwtPayload = {
  id: number;
  email: string;
  name: string;
};

export const signToken = (payload: JwtPayload): string => {
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn: "7d" });
};

export const verifyToken = (token: string): JwtPayload => {
  return jwt.verify(token, env.JWT_SECRET) as JwtPayload;
};

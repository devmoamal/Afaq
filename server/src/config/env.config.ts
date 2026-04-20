import { logger } from "@/lib/logger";
import { z } from "zod";

const isProduction = process.env.NODE_ENV === "production";

const envSchema = z.object({
  // Environment
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),

  // Server
  PORT: z.string().transform(Number).default(3000),

  // Database
  POSTGRESQL_URL: isProduction
    ? z.string().min(1, "POSTGRESQL_URL is required")
    : z
        .string()
        .min(1)
        .default("postgres://postgres:postgres@localhost:5432/Afaq"),

  // JWT
  JWT_SECRET: isProduction
    ? z.string().min(32, "JWT_SECRET must be at least 32 characters")
    : z.string().default("afaq-dev-secret-key-please-change-in-production"),
});

const parse = envSchema.safeParse(process.env);

if (!parse.success) {
  logger.error("Invalid environment variables:", parse.error);
  process.exit(1);
}

const env = parse.data;
const isDevelopment = env.NODE_ENV === "development";

export { env, isDevelopment, isProduction };

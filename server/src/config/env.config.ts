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
  POSTGRESQL_URL: z.string().min(1, "POSTGRESQL_URL is required"),

  // JWT
  JWT_SECRET: z.string().min(1, "JWT_SECRET is required"),

  // Timezone
  TZ: z.string().default("Asia/Baghdad"),
});

const parse = envSchema.safeParse(process.env);

if (!parse.success) {
  logger.error("Invalid environment variables:", parse.error);
  process.exit(1);
}

const env = parse.data;
const isDevelopment = env.NODE_ENV === "development";

export { env, isDevelopment, isProduction };

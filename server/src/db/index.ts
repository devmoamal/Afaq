import { env } from "@/config/env.config";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

const pool = new Pool({
  connectionString: env.POSTGRESQL_URL,
  options: `-c timezone=${env.TZ}`,
});

const db = drizzle(pool, { schema });

export default db;

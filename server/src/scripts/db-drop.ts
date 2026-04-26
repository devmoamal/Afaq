import { env } from "@/config/env.config";
import { Client } from "pg";

async function dropDatabase() {
  const dbUrl = env.POSTGRESQL_URL;

  const url = new URL(dbUrl);
  const dbName = url.pathname.slice(1); // remove leading slash
  
  if (!dbName || dbName === 'postgres') {
    console.error("❌ Invalid database name or cannot drop 'postgres' database.");
    process.exit(1);
  }

  // connect to default postgres db to drop the target one
  url.pathname = '/postgres';
  const client = new Client({ connectionString: url.toString() });
  
  try {
    await client.connect();
    console.log(`🚀 Dropping database "${dbName}"...`);
    
    // Disconnect all other users from the database before dropping
    await client.query(`
      SELECT pg_terminate_backend(pg_stat_activity.pid)
      FROM pg_stat_activity
      WHERE pg_stat_activity.datname = $1
      AND pid <> pg_backend_pid();
    `, [dbName]);

    await client.query(`DROP DATABASE IF EXISTS "${dbName}"`);
    console.log(`✅ Database "${dbName}" dropped.`);
  } catch (error) {
    console.error("❌ Error dropping database:", error);
    process.exit(1);
  } finally {
    await client.end();
  }
}

dropDatabase();

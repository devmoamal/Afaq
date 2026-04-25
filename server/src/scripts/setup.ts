import { execSync } from "child_process";
import { Client } from "pg";

async function setup() {
  const dbUrl = process.env.POSTGRESQL_URL;
  if (!dbUrl) {
    console.error("❌ POSTGRESQL_URL environment variable is not set.");
    process.exit(1);
  }

  const url = new URL(dbUrl);
  const dbName = url.pathname.slice(1); // remove leading slash
  
  // connect to default postgres db to create the new one
  url.pathname = '/postgres';
  const client = new Client({ connectionString: url.toString() });
  await client.connect();
  
  try {
    const res = await client.query('SELECT datname FROM pg_database WHERE datname = $1', [dbName]);
    if (res.rows.length === 0) {
      console.log(`🚀 Database "${dbName}" does not exist. Creating...`);
      // cannot use parameters for database name in CREATE DATABASE
      await client.query(`CREATE DATABASE "${dbName}"`);
      console.log("✅ Database created.");
    } else {
      console.log(`✅ Database "${dbName}" already exists.`);
    }
  } catch (error) {
    console.error("❌ Error creating database:", error);
    process.exit(1);
  } finally {
    await client.end();
  }

  try {
    console.log("🚀 Pushing database schema changes...");
    execSync("bunx drizzle-kit push", { stdio: "inherit" });
    console.log("✅ Schema pushed.");

    console.log("🚀 Seeding database...");
    execSync("bun run src/scripts/seed.ts", { stdio: "inherit" });
    console.log("✅ Database seeded.");
  } catch (error) {
    console.error("❌ Error during setup:", error);
    process.exit(1);
  }
}

setup();

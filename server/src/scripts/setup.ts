import { execSync } from "child_process";
import postgres from "postgres";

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
  const sql = postgres(url.toString());
  
  try {
    const dbs = await sql`SELECT datname FROM pg_database WHERE datname = ${dbName}`;
    if (dbs.length === 0) {
      console.log(`🚀 Database "${dbName}" does not exist. Creating...`);
      // cannot use parameters for database name in CREATE DATABASE
      await sql.unsafe(`CREATE DATABASE "${dbName}"`);
      console.log("✅ Database created.");
    } else {
      console.log(`✅ Database "${dbName}" already exists.`);
    }
  } catch (error) {
    console.error("❌ Error creating database:", error);
    process.exit(1);
  } finally {
    await sql.end();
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

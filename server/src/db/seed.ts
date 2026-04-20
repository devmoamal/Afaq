import { db } from "@/db";
import { admins } from "@/db/schema";
import bcrypt from "bcryptjs";
import { logger } from "@/lib/logger";

async function seed() {
  logger.info("Seeding database...");

  const password = await bcrypt.hash("admin123", 10);

  await db
    .insert(admins)
    .values({
      email: "admin@afaq.com",
      password,
      name: "Super Admin",
    })
    .onConflictDoNothing();

  logger.info("✅ Seed complete. Admin: admin@afaq.com / admin123");
  process.exit(0);
}

seed().catch((err) => {
  logger.error("Seed failed:", err);
  process.exit(1);
});

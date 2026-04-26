import { adminsTable } from "@/db/schema";
import bcrypt from "bcryptjs";
import { logger } from "@/lib/logger";
import { db } from "@/db";

async function createAdmin() {
  logger.info("🚀 Creating default admin user...");

  const password = "12345678";
  const email = "muslim@afaq.com";
  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    const result = await db
      .insert(adminsTable)
      .values({
        email: email,
        password: hashedPassword,
        role: "Owner",
        name: "Muslim Sabah",
      })
      .onConflictDoNothing()
      .returning();

    if (result.length > 0) {
      logger.info("✅ Admin created successfully:");
      logger.info(`Email: ${email}`);
      logger.info(`Password: ${password} (Please change after first login)`);
    } else {
      logger.warn("⚠️ Admin user already exists. No new user created.");
    }

    process.exit(0);
  } catch (error) {
    logger.error("❌ Failed to create admin:", error);
    process.exit(1);
  }
}

createAdmin();

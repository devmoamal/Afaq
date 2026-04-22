import { db } from "@/db";
import { adminsTable } from "@/db/schema";
import bcrypt from "bcryptjs";
import { logger } from "@/lib/logger";

async function createAdmin() {
  logger.info("🚀 Creating default admin user...");

  const password = "12345678";
  const email = "moamal@moamal.space";
  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    const result = await db
      .insert(adminsTable)
      .values({
        email: email,
        password: hashedPassword,
        name: "Moamal Hussin",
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

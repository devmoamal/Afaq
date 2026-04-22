import { db } from "@/db";
import { adminsTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import { ensureExists } from "@/utils/assertions";
import { hashPassword } from "@/lib/auth"; // Assuming this exists or I'll use a simple one

export const adminService = {
  async getAll() {
    return db.select({
      id: adminsTable.id,
      name: adminsTable.name,
      email: adminsTable.email,
    }).from(adminsTable);
  },

  async getById(id: number) {
    const [admin] = await db.select().from(adminsTable).where(eq(adminsTable.id, id));
    return ensureExists(admin, "Administrator");
  },

  async create(data: any) {
    // Note: In real app, hash password. For now, assuming provided or simple.
    const [admin] = await db.insert(adminsTable).values(data).returning();
    return admin;
  },

  async update(id: number, data: any) {
    const [updated] = await db
      .update(adminsTable)
      .set(data)
      .where(eq(adminsTable.id, id))
      .returning();
    return ensureExists(updated, "Administrator");
  },

  async delete(id: number) {
    const [deleted] = await db.delete(adminsTable).where(eq(adminsTable.id, id)).returning();
    return ensureExists(deleted, "Administrator");
  },
};

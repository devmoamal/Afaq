import { db } from "@/db";
import { adminsTable } from "@/db/schema";
import { eq } from "drizzle-orm";

export const adminRepository = {
  async findByEmail(email: string) {
    const result = await db.select().from(adminsTable).where(eq(adminsTable.email, email)).limit(1);
    return result[0] ?? null;
  },

  async findById(id: number) {
    const result = await db.select().from(adminsTable).where(eq(adminsTable.id, id)).limit(1);
    return result[0] ?? null;
  },
};

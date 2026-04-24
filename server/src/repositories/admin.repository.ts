import { db } from "@/db";
import { adminsTable } from "@/db/schema";
import { eq, sql, ilike, or, desc, asc } from "drizzle-orm";

export const adminRepository = {
  async findAll(
    page: number,
    limit: number,
    search?: string,
    sortOrder: "asc" | "desc" = "desc",
  ) {
    const offset = (page - 1) * limit;

    const whereClause = search
      ? or(
          ilike(adminsTable.name, `%${search}%`),
          ilike(adminsTable.email, `%${search}%`),
        )
      : undefined;

    const [rows, countResult] = await Promise.all([
      db
        .select({
          id: adminsTable.id,
          name: adminsTable.name,
          email: adminsTable.email,
          role: adminsTable.role,
        })
        .from(adminsTable)
        .where(whereClause)
        .orderBy(sortOrder === "desc" ? desc(adminsTable.id) : asc(adminsTable.id))
        .limit(limit)
        .offset(offset),
      db
        .select({ count: sql<number>`count(*)` })
        .from(adminsTable)
        .where(whereClause),
    ]);

    return { data: rows, total: Number(countResult[0].count) };
  },

  async findByEmail(email: string) {
    const result = await db
      .select()
      .from(adminsTable)
      .where(eq(adminsTable.email, email))
      .limit(1);
    return result[0] ?? null;
  },

  async findById(id: number) {
    const result = await db
      .select()
      .from(adminsTable)
      .where(eq(adminsTable.id, id))
      .limit(1);
    return result[0] ?? null;
  },
};

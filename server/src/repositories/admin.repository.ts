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
      db.query.adminsTable.findMany({
        columns: {
          id: true,
          name: true,
          email: true,
          role: true,
        },
        where: whereClause,
        orderBy: sortOrder === "desc" ? desc(adminsTable.id) : asc(adminsTable.id),
        limit: limit,
        offset: offset,
      }),
      db
        .select({ count: sql<number>`count(*)` })
        .from(adminsTable)
        .where(whereClause),
    ]);

    return { data: rows, total: Number(countResult[0].count) };
  },

  async findByEmail(email: string) {
    return (
      (await db.query.adminsTable.findFirst({
        where: eq(adminsTable.email, email),
      })) ?? null
    );
  },

  async findById(id: number) {
    return (
      (await db.query.adminsTable.findFirst({
        where: eq(adminsTable.id, id),
      })) ?? null
    );
  },
};

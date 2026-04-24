import { db } from "@/db";
import { routesTable } from "@/db/schema";
import { eq, sql, ilike, or, desc, asc } from "drizzle-orm";
import type { createTripSchema, updateTripSchema } from "@afaq/shared";
import type { z } from "zod";

type CreateTrip = z.infer<typeof createTripSchema>;
type UpdateTrip = z.infer<typeof updateTripSchema>;

export const routeRepository = {
  async findAll(
    page: number,
    limit: number,
    search?: string,
    sortOrder: "asc" | "desc" = "desc",
  ) {
    const offset = (page - 1) * limit;

    const whereClause = search
      ? or(
          ilike(routesTable.from, `%${search}%`),
          ilike(routesTable.to, `%${search}%`),
          ilike(routesTable.flightNumber, `%${search}%`),
        )
      : undefined;

    const [rows, countResult] = await Promise.all([
      db
        .select()
        .from(routesTable)
        .where(whereClause)
        .orderBy(sortOrder === "desc" ? desc(routesTable.id) : asc(routesTable.id))
        .limit(limit)
        .offset(offset),
      db
        .select({ count: sql<number>`count(*)` })
        .from(routesTable)
        .where(whereClause),
    ]);

    return { data: rows, total: Number(countResult[0].count) };
  },

  async findById(id: number) {
    const result = await db
      .select()
      .from(routesTable)
      .where(eq(routesTable.id, id))
      .limit(1);
    return result[0] ?? null;
  },

  async create(data: CreateTrip) {
    const result = await db.insert(routesTable).values(data).returning();
    return result[0];
  },

  async update(id: number, data: UpdateTrip) {
    const result = await db
      .update(routesTable)
      .set(data)
      .where(eq(routesTable.id, id))
      .returning();
    return result[0] ?? null;
  },

  async delete(id: number) {
    const result = await db
      .delete(routesTable)
      .where(eq(routesTable.id, id))
      .returning();
    return result[0] ?? null;
  },
};

import { db } from "@/db";
import { bookingsTable } from "@/db/schema";
import { eq, sql, ilike, or, desc, asc } from "drizzle-orm";

type CreateBookingData = {
  reference: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
};

export const bookingRepository = {
  async findAll(
    page: number,
    limit: number,
    search?: string,
    sortOrder: "asc" | "desc" = "desc",
  ) {
    const offset = (page - 1) * limit;

    const whereClause = search
      ? or(
          ilike(bookingsTable.reference, `%${search}%`),
          ilike(bookingsTable.customerName, `%${search}%`),
          ilike(bookingsTable.customerEmail, `%${search}%`),
          ilike(bookingsTable.customerPhone, `%${search}%`),
        )
      : undefined;

    const [rows, countResult] = await Promise.all([
      db
        .select()
        .from(bookingsTable)
        .where(whereClause)
        .orderBy(sortOrder === "desc" ? desc(bookingsTable.id) : asc(bookingsTable.id))
        .limit(limit)
        .offset(offset),
      db
        .select({ count: sql<number>`count(*)` })
        .from(bookingsTable)
        .where(whereClause),
    ]);
    return { data: rows, total: Number(countResult[0].count) };
  },

  async findById(id: number) {
    const result = await db
      .select()
      .from(bookingsTable)
      .where(eq(bookingsTable.id, id))
      .limit(1);
    return result[0] ?? null;
  },

  async findByReference(reference: string) {
    const result = await db
      .select()
      .from(bookingsTable)
      .where(eq(bookingsTable.reference, reference))
      .limit(1);
    return result[0] ?? null;
  },

  async create(data: CreateBookingData) {
    const result = await db.insert(bookingsTable).values(data).returning();
    return result[0];
  },
};

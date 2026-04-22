import { db } from "@/db";
import { ticketsTable } from "@/db/schema";
import { eq, sql } from "drizzle-orm";

export const ticketRepository = {
  async findAll(page: number, limit: number) {
    const offset = (page - 1) * limit;
    const [rows, countResult] = await Promise.all([
      db.select().from(ticketsTable).limit(limit).offset(offset),
      db.select({ count: sql<number>`count(*)` }).from(ticketsTable),
    ]);
    return { data: rows, total: Number(countResult[0].count) };
  },

  async findByBookingId(bookingId: number) {
    return db.select().from(ticketsTable).where(eq(ticketsTable.bookingId, bookingId));
  },

  async findById(id: number) {
    const result = await db.select().from(ticketsTable).where(eq(ticketsTable.id, id)).limit(1);
    return result[0] ?? null;
  },

  async cancel(id: number) {
    const result = await db
      .update(ticketsTable)
      .set({ status: "cancelled" })
      .where(eq(ticketsTable.id, id))
      .returning();
    return result[0] ?? null;
  },
};

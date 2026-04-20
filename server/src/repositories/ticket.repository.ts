import { db } from "@/db";
import { tickets } from "@/db/schema";
import { eq, sql } from "drizzle-orm";

export const ticketRepository = {
  async findAll(page: number, limit: number) {
    const offset = (page - 1) * limit;
    const [rows, countResult] = await Promise.all([
      db.select().from(tickets).limit(limit).offset(offset),
      db.select({ count: sql<number>`count(*)` }).from(tickets),
    ]);
    return { data: rows, total: Number(countResult[0].count) };
  },

  async findByBookingId(bookingId: number) {
    return db.select().from(tickets).where(eq(tickets.bookingId, bookingId));
  },

  async findById(id: number) {
    const result = await db.select().from(tickets).where(eq(tickets.id, id)).limit(1);
    return result[0] ?? null;
  },

  async cancel(id: number) {
    const result = await db
      .update(tickets)
      .set({ status: "cancelled" })
      .where(eq(tickets.id, id))
      .returning();
    return result[0] ?? null;
  },
};

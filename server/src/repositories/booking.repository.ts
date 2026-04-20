import { db } from "@/db";
import { bookings } from "@/db/schema";
import { eq, sql } from "drizzle-orm";

type CreateBookingData = {
  reference: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
};

export const bookingRepository = {
  async findAll(page: number, limit: number) {
    const offset = (page - 1) * limit;
    const [rows, countResult] = await Promise.all([
      db.select().from(bookings).limit(limit).offset(offset),
      db.select({ count: sql<number>`count(*)` }).from(bookings),
    ]);
    return { data: rows, total: Number(countResult[0].count) };
  },

  async findById(id: number) {
    const result = await db.select().from(bookings).where(eq(bookings.id, id)).limit(1);
    return result[0] ?? null;
  },

  async findByReference(reference: string) {
    const result = await db.select().from(bookings).where(eq(bookings.reference, reference)).limit(1);
    return result[0] ?? null;
  },

  async create(data: CreateBookingData) {
    const result = await db.insert(bookings).values(data).returning();
    return result[0];
  },
};

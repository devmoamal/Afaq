import { db } from "@/db";
import { tripsTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import type { createTripSchema, updateTripSchema } from "@afaq/shared";
import type { z } from "zod";

type CreateTrip = z.infer<typeof createTripSchema>;
type UpdateTrip = z.infer<typeof updateTripSchema>;

export const tripRepository = {
  async findAll() {
    return db.select().from(tripsTable);
  },

  async findById(id: number) {
    const result = await db.select().from(tripsTable).where(eq(tripsTable.id, id)).limit(1);
    return result[0] ?? null;
  },

  async create(data: CreateTrip) {
    const result = await db.insert(tripsTable).values(data).returning();
    return result[0];
  },

  async update(id: number, data: UpdateTrip) {
    const result = await db.update(tripsTable).set(data).where(eq(tripsTable.id, id)).returning();
    return result[0] ?? null;
  },

  async delete(id: number) {
    const result = await db.delete(tripsTable).where(eq(tripsTable.id, id)).returning();
    return result[0] ?? null;
  },
};

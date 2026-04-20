import { db } from "@/db";
import { flights } from "@/db/schema";
import { eq } from "drizzle-orm";
import type { createFlightSchema, updateFlightSchema } from "@afaq/shared";
import type { z } from "zod";

type CreateFlight = z.infer<typeof createFlightSchema>;
type UpdateFlight = z.infer<typeof updateFlightSchema>;

export const flightRepository = {
  async findAll() {
    return db.select().from(flights);
  },

  async findById(id: number) {
    const result = await db.select().from(flights).where(eq(flights.id, id)).limit(1);
    return result[0] ?? null;
  },

  async create(data: CreateFlight) {
    const result = await db.insert(flights).values(data).returning();
    return result[0];
  },

  async update(id: number, data: UpdateFlight) {
    const result = await db.update(flights).set(data).where(eq(flights.id, id)).returning();
    return result[0] ?? null;
  },

  async delete(id: number) {
    const result = await db.delete(flights).where(eq(flights.id, id)).returning();
    return result[0] ?? null;
  },
};

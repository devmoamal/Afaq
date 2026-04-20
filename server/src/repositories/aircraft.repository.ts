import { db } from "@/db";
import { aircrafts } from "@/db/schema";
import { eq } from "drizzle-orm";
import type { createAircraftSchema, updateAircraftSchema } from "@afaq/shared";
import type { z } from "zod";

type CreateAircraft = z.infer<typeof createAircraftSchema>;
type UpdateAircraft = z.infer<typeof updateAircraftSchema>;

export const aircraftRepository = {
  async findAll() {
    return db.select().from(aircrafts);
  },

  async findById(id: number) {
    const result = await db.select().from(aircrafts).where(eq(aircrafts.id, id)).limit(1);
    return result[0] ?? null;
  },

  async create(data: CreateAircraft) {
    const result = await db.insert(aircrafts).values(data).returning();
    return result[0];
  },

  async update(id: number, data: UpdateAircraft) {
    const result = await db.update(aircrafts).set(data).where(eq(aircrafts.id, id)).returning();
    return result[0] ?? null;
  },

  async delete(id: number) {
    const result = await db.delete(aircrafts).where(eq(aircrafts.id, id)).returning();
    return result[0] ?? null;
  },
};

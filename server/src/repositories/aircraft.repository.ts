import { db } from "@/db";
import { aircraftsTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import type { createAircraftSchema, updateAircraftSchema } from "@afaq/shared";
import type { z } from "zod";

type CreateAircraft = z.infer<typeof createAircraftSchema>;
type UpdateAircraft = z.infer<typeof updateAircraftSchema>;

export const aircraftRepository = {
  async findAll() {
    return db.select().from(aircraftsTable);
  },

  async findById(id: number) {
    const result = await db.select().from(aircraftsTable).where(eq(aircraftsTable.id, id)).limit(1);
    return result[0] ?? null;
  },

  async create(data: CreateAircraft) {
    const result = await db.insert(aircraftsTable).values(data).returning();
    return result[0];
  },

  async update(id: number, data: UpdateAircraft) {
    const result = await db.update(aircraftsTable).set(data).where(eq(aircraftsTable.id, id)).returning();
    return result[0] ?? null;
  },

  async delete(id: number) {
    const result = await db.delete(aircraftsTable).where(eq(aircraftsTable.id, id)).returning();
    return result[0] ?? null;
  },
};

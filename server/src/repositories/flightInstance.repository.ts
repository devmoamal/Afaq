import { db } from "@/db";
import { flightInstances, flights, aircrafts } from "@/db/schema";
import { eq, and, gte, lt, sql } from "drizzle-orm";
import type { createFlightInstanceSchema, updateFlightInstanceSchema } from "@afaq/shared";
import type { z } from "zod";

type CreateFlightInstance = z.infer<typeof createFlightInstanceSchema>;
type UpdateFlightInstance = z.infer<typeof updateFlightInstanceSchema>;

export const flightInstanceRepository = {
  async findAll() {
    return db
      .select()
      .from(flightInstances)
      .leftJoin(flights, eq(flightInstances.flightId, flights.id))
      .leftJoin(aircrafts, eq(flightInstances.aircraftId, aircrafts.id));
  },

  async findById(id: number) {
    const result = await db
      .select()
      .from(flightInstances)
      .leftJoin(flights, eq(flightInstances.flightId, flights.id))
      .leftJoin(aircrafts, eq(flightInstances.aircraftId, aircrafts.id))
      .where(eq(flightInstances.id, id))
      .limit(1);
    return result[0] ?? null;
  },

  async findRawById(id: number) {
    const result = await db.select().from(flightInstances).where(eq(flightInstances.id, id)).limit(1);
    return result[0] ?? null;
  },

  async search(origin: string, destination: string, date: string) {
    const dayStart = new Date(`${date}T00:00:00.000Z`);
    const dayEnd = new Date(`${date}T23:59:59.999Z`);

    return db
      .select()
      .from(flightInstances)
      .innerJoin(flights, eq(flightInstances.flightId, flights.id))
      .innerJoin(aircrafts, eq(flightInstances.aircraftId, aircrafts.id))
      .where(
        and(
          eq(sql`LOWER(${flights.origin})`, origin.toLowerCase()),
          eq(sql`LOWER(${flights.destination})`, destination.toLowerCase()),
          gte(flightInstances.departureTime, dayStart),
          lt(flightInstances.departureTime, dayEnd),
          eq(flightInstances.status, "scheduled"),
        ),
      );
  },

  async create(data: CreateFlightInstance) {
    const result = await db.insert(flightInstances).values({
      ...data,
      departureTime: new Date(data.departureTime),
      arrivalTime: new Date(data.arrivalTime),
      price: String(data.price),
    }).returning();
    return result[0];
  },

  async update(id: number, data: UpdateFlightInstance) {
    const updateData: Record<string, unknown> = { ...data };
    if (data.departureTime) updateData.departureTime = new Date(data.departureTime);
    if (data.arrivalTime) updateData.arrivalTime = new Date(data.arrivalTime);
    if (data.price !== undefined) updateData.price = String(data.price);

    const result = await db.update(flightInstances).set(updateData).where(eq(flightInstances.id, id)).returning();
    return result[0] ?? null;
  },

  async delete(id: number) {
    const result = await db.delete(flightInstances).where(eq(flightInstances.id, id)).returning();
    return result[0] ?? null;
  },

  async decrementSeats(id: number, count: number) {
    await db
      .update(flightInstances)
      .set({ availableSeats: sql`${flightInstances.availableSeats} - ${count}` })
      .where(eq(flightInstances.id, id));
  },
};

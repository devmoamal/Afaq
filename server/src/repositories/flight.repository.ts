import { db } from "@/db";
import { flightsTable, routesTable, aircraftsTable } from "@/db/schema";
import { eq, and, gte, lt, sql, or, ilike, desc, asc } from "drizzle-orm";
import type {
  createFlightSchema,
  FlightStatus,
  updateFlightSchema,
} from "@afaq/shared";
import type { z } from "zod";

type CreateFlight = z.infer<typeof createFlightSchema>;
type UpdateFlight = z.infer<typeof updateFlightSchema>;

export const flightRepository = {
  async findAll(
    page: number,
    limit: number,
    search?: string,
    sortOrder: "asc" | "desc" = "desc",
    status?: FlightStatus,
  ) {
    const offset = (page - 1) * limit;

    const conditions = [];

    if (search) {
      conditions.push(
        or(
          ilike(routesTable.from, `%${search}%`),
          ilike(routesTable.to, `%${search}%`),
          ilike(aircraftsTable.model, `%${search}%`),
        ),
      );
    }

    if (status) {
      conditions.push(eq(flightsTable.status, status));
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const [rows, countResult] = await Promise.all([
      db
        .select()
        .from(flightsTable)
        .leftJoin(routesTable, eq(flightsTable.tripId, routesTable.id))
        .leftJoin(
          aircraftsTable,
          eq(flightsTable.aircraftId, aircraftsTable.id),
        )
        .where(whereClause)
        .orderBy(
          sortOrder === "desc" ? desc(flightsTable.id) : asc(flightsTable.id),
        )
        .limit(limit)
        .offset(offset),
      db
        .select({ count: sql<number>`count(*)` })
        .from(flightsTable)
        .leftJoin(routesTable, eq(flightsTable.tripId, routesTable.id))
        .leftJoin(
          aircraftsTable,
          eq(flightsTable.aircraftId, aircraftsTable.id),
        )
        .where(whereClause),
    ]);

    return { data: rows, total: Number(countResult[0].count) };
  },

  async findById(id: number) {
    const result = await db
      .select()
      .from(flightsTable)
      .leftJoin(routesTable, eq(flightsTable.tripId, routesTable.id))
      .leftJoin(aircraftsTable, eq(flightsTable.aircraftId, aircraftsTable.id))
      .where(eq(flightsTable.id, id))
      .limit(1);
    return result[0] ?? null;
  },

  async findRawById(id: number) {
    const result = await db
      .select()
      .from(flightsTable)
      .where(eq(flightsTable.id, id))
      .limit(1);
    return result[0] ?? null;
  },

  async search(from: string, to: string, date: string) {
    const dayStart = new Date(`${date}T00:00:00.000Z`);
    const dayEnd = new Date(`${date}T23:59:59.999Z`);

    return db
      .select()
      .from(flightsTable)
      .innerJoin(routesTable, eq(flightsTable.tripId, routesTable.id))
      .innerJoin(aircraftsTable, eq(flightsTable.aircraftId, aircraftsTable.id))
      .where(
        and(
          eq(sql`LOWER(${routesTable.from})`, from.toLowerCase()),
          eq(sql`LOWER(${routesTable.to})`, to.toLowerCase()),
          gte(flightsTable.departureTime, dayStart),
          lt(flightsTable.departureTime, dayEnd),
          eq(flightsTable.status, "scheduled"),
        ),
      );
  },

  async create(data: CreateFlight) {
    const result = await db
      .insert(flightsTable)
      .values({
        ...data,
        departureTime: new Date(data.departureTime),
        arrivalTime: new Date(data.arrivalTime),
        price: String(data.price),
      })
      .returning();
    return result[0];
  },

  async update(id: number, data: UpdateFlight) {
    const updateData: Record<string, unknown> = { ...data };
    if (data.departureTime)
      updateData.departureTime = new Date(data.departureTime);
    if (data.arrivalTime) updateData.arrivalTime = new Date(data.arrivalTime);
    if (data.price !== undefined) updateData.price = String(data.price);

    const result = await db
      .update(flightsTable)
      .set(updateData)
      .where(eq(flightsTable.id, id))
      .returning();
    return result[0] ?? null;
  },

  async delete(id: number) {
    const result = await db
      .delete(flightsTable)
      .where(eq(flightsTable.id, id))
      .returning();
    return result[0] ?? null;
  },

  async decrementSeats(id: number, count: number) {
    await db
      .update(flightsTable)
      .set({ availableSeats: sql`${flightsTable.availableSeats} - ${count}` })
      .where(eq(flightsTable.id, id));
  },
};

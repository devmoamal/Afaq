import { db } from "@/db";
import { ticketsTable, flightsTable, routesTable } from "@/db/schema";
import { eq, sql, ilike, or, desc, asc } from "drizzle-orm";

export const ticketRepository = {
  async findAll(
    page: number,
    limit: number,
    search?: string,
    sortOrder: "asc" | "desc" = "desc",
  ) {
    const offset = (page - 1) * limit;

    const whereClause = search
      ? or(
          ilike(ticketsTable.passengerName, `%${search}%`),
          ilike(ticketsTable.status, `%${search}%`),
          ilike(ticketsTable.seatNumber, `%${search}%`),
          ilike(routesTable.from, `%${search}%`),
          ilike(routesTable.to, `%${search}%`),
        )
      : undefined;

    const [rows, countResult] = await Promise.all([
      db
        .select({
          id: ticketsTable.id,
          passengerName: ticketsTable.passengerName,
          seatNumber: ticketsTable.seatNumber,
          price: ticketsTable.price,
          status: ticketsTable.status,
          flightId: ticketsTable.flightId,
          flight: {
            route: {
              from: routesTable.from,
              to: routesTable.to,
            },
          },
        })
        .from(ticketsTable)
        .leftJoin(flightsTable, eq(ticketsTable.flightId, flightsTable.id))
        .leftJoin(routesTable, eq(flightsTable.tripId, routesTable.id))
        .where(whereClause)
        .orderBy(
          sortOrder === "desc" ? desc(ticketsTable.id) : asc(ticketsTable.id),
        )
        .limit(limit)
        .offset(offset),
      db
        .select({ count: sql<number>`count(*)` })
        .from(ticketsTable)
        .leftJoin(flightsTable, eq(ticketsTable.flightId, flightsTable.id))
        .leftJoin(routesTable, eq(flightsTable.tripId, routesTable.id))
        .where(whereClause),
    ]);

    return { data: rows, total: Number(countResult[0].count) };
  },

  async findByBookingId(bookingId: number) {
    return db
      .select()
      .from(ticketsTable)
      .where(eq(ticketsTable.bookingId, bookingId));
  },

  async findById(id: number) {
    const result = await db
      .select()
      .from(ticketsTable)
      .where(eq(ticketsTable.id, id))
      .limit(1);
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

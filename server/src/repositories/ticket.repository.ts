import { db } from "@/db";
import { ticketsTable, flightsTable, routesTable, bookingsTable } from "@/db/schema";
import { eq, sql, ilike, or, and, desc, asc } from "drizzle-orm";

export const ticketRepository = {
  async findAll(
    page: number,
    limit: number,
    search?: string,
    sortOrder: "asc" | "desc" = "desc",
  ) {
    const offset = (page - 1) * limit;

    const conditions = [];

    if (search) {
      conditions.push(
        or(
          ilike(ticketsTable.passengerName, `%${search}%`),
          ilike(sql`${ticketsTable.id}::text`, `%${search}%`),
          ilike(bookingsTable.reference, `%${search}%`),
          ilike(routesTable.from, `%${search}%`),
          ilike(routesTable.to, `%${search}%`),
        ),
      );
    }


    const whereClause =
      conditions.length > 0 ? and(...(conditions as any)) : undefined;

    const [rows, countResult] = await Promise.all([
      db
        .select({
          id: ticketsTable.id,
          bookingId: ticketsTable.bookingId,
          passengerName: ticketsTable.passengerName,
          seatNumber: ticketsTable.seatNumber,
          price: ticketsTable.price,
          flightId: ticketsTable.flightId,
          from: routesTable.from,
          to: routesTable.to,
          departureTime: flightsTable.departureTime,
          arrivalTime: flightsTable.arrivalTime,
          bookingReference: bookingsTable.reference,
          createdAt: ticketsTable.createdAt,
        })
        .from(ticketsTable)
        .leftJoin(flightsTable, eq(ticketsTable.flightId, flightsTable.id))
        .leftJoin(routesTable, eq(flightsTable.tripId, routesTable.id))
        .leftJoin(bookingsTable, eq(ticketsTable.bookingId, bookingsTable.id))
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
        .leftJoin(bookingsTable, eq(ticketsTable.bookingId, bookingsTable.id))
        .where(whereClause),
    ]);

    return {
      data: rows.map((row) => ({
        id: row.id,
        bookingId: row.bookingId,
        passengerName: row.passengerName,
        seatNumber: row.seatNumber,
        price: row.price,
        flightId: row.flightId,
        booking: {
          reference: row.bookingReference,
        },
        flight: {
          departureTime: row.departureTime,
          arrivalTime: row.arrivalTime,
          trip: {
            from: row.from,
            to: row.to,
          },
        },
        createdAt: row.createdAt,
      })),
      total: Number(countResult[0].count),
    };
  },

  async findByBookingId(bookingId: number) {
    return db
      .select()
      .from(ticketsTable)
      .where(eq(ticketsTable.bookingId, bookingId));
  },

  async findById(id: number) {
    return (
      (await db.query.ticketsTable.findFirst({
        where: eq(ticketsTable.id, id),
      })) ?? null
    );
  },

};

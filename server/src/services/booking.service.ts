import { db } from "@/db";
import { bookingsTable, ticketsTable, flightsTable, routesTable } from "@/db/schema";
import { bookingRepository } from "@/repositories/booking.repository";
import { BadRequestError } from "@/lib/error";
import { generateReference, paginateResponse } from "@/utils";
import { eq, sql } from "drizzle-orm";
import { ensureExists } from "@/utils/assertions";
import type { createBookingSchema } from "@afaq/shared";
import type { z } from "zod";

type CreateBooking = z.infer<typeof createBookingSchema>;

export const bookingService = {
  async getAll(
    page: number,
    limit: number,
    search?: string,
    sortOrder: "asc" | "desc" = "desc",
  ) {
    const { data, total } = await bookingRepository.findAll(
      page,
      limit,
      search,
      sortOrder,
    );
    return paginateResponse(data, total, page, limit);
  },

  async getById(id: number) {
    const booking = await bookingRepository.findById(id);
    return ensureExists(booking, "Booking", id);
  },

  async getTickets(bookingId: number) {
    const rows = await db
      .select({
        id: ticketsTable.id,
        bookingId: ticketsTable.bookingId,
        flightId: ticketsTable.flightId,
        passengerName: ticketsTable.passengerName,
        seatNumber: ticketsTable.seatNumber,
        price: ticketsTable.price,
        status: ticketsTable.status,
        departureTime: flightsTable.departureTime,
        arrivalTime: flightsTable.arrivalTime,
        from: routesTable.from,
        to: routesTable.to,
        bookingReference: bookingsTable.reference,
      })
      .from(ticketsTable)
      .leftJoin(flightsTable, eq(ticketsTable.flightId, flightsTable.id))
      .leftJoin(routesTable, eq(flightsTable.tripId, routesTable.id))
      .leftJoin(bookingsTable, eq(ticketsTable.bookingId, bookingsTable.id))
      .where(eq(ticketsTable.bookingId, bookingId));

    return rows.map((row) => ({
      id: row.id,
      bookingId: row.bookingId,
      flightId: row.flightId,
      passengerName: row.passengerName,
      seatNumber: row.seatNumber,
      price: row.price,
      status: row.status,
      booking: { reference: row.bookingReference },
      flight: {
        departureTime: row.departureTime,
        arrivalTime: row.arrivalTime,
        trip: { from: row.from, to: row.to },
      },
    }));
  },

  async create(input: CreateBooking) {
    return db.transaction(async (tx) => {
      // 1. Check available seats
      const flight = await tx
        .select()
        .from(flightsTable)
        .where(eq(flightsTable.id, input.flightId))
        .limit(1);

      if (!flight[0]) throw new BadRequestError("Flight not found");
      if (flight[0].availableSeats < input.passengers.length) {
        throw new BadRequestError(
          `Not enough seats. Available: ${flight[0].availableSeats}, requested: ${input.passengers.length}`,
        );
      }
      if (flight[0].status !== "scheduled") {
        throw new BadRequestError("Flight is not available for booking");
      }

      // 2. Create booking
      const reference = generateReference();
      const [booking] = await tx
        .insert(bookingsTable)
        .values({
          reference,
          customerName: input.customerName,
          customerPhone: input.customerPhone,
          customerEmail: input.customerEmail,
          totalPrice: String(input.price),
        })
        .returning();

      // 3. Create tickets
      const unitPrice = input.price / input.passengers.length;
      const ticketRows = input.passengers.map((p) => ({
        bookingId: booking.id,
        flightId: input.flightId,
        passengerName: p.passengerName,
        seatNumber: p.seatNumber ?? null,
        price: String(unitPrice),
        status: "confirmed" as const,
      }));
      const createdTickets = await tx.insert(ticketsTable).values(ticketRows).returning();

      // 4. Decrement seats atomically
      await tx
        .update(flightsTable)
        .set({ availableSeats: sql`${flightsTable.availableSeats} - ${input.passengers.length}` })
        .where(eq(flightsTable.id, input.flightId));

      return { booking, tickets: createdTickets };
    });
  },
};

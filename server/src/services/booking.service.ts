import { db } from "@/db";
import { bookingsTable, ticketsTable, flightsTable } from "@/db/schema";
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
        })
        .returning();

      // 3. Create tickets
      const ticketRows = input.passengers.map((p) => ({
        bookingId: booking.id,
        flightId: input.flightId,
        passengerName: p.passengerName,
        seatNumber: p.seatNumber ?? null,
        price: String(input.price),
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

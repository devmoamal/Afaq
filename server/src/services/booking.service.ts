import { db } from "@/db";
import { bookings, tickets, flightInstances } from "@/db/schema";
import { bookingRepository } from "@/repositories/booking.repository";
import { BadRequestError } from "@/lib/error";
import { eq, sql } from "drizzle-orm";
import type { createBookingSchema } from "@afaq/shared";
import type { z } from "zod";

type CreateBooking = z.infer<typeof createBookingSchema>;

const generateReference = () => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let ref = "";
  for (let i = 0; i < 8; i++) ref += chars[Math.floor(Math.random() * chars.length)];
  return ref;
};

export const bookingService = {
  async getAll(page: number, limit: number) {
    const { data, total } = await bookingRepository.findAll(page, limit);
    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  },

  async book(input: CreateBooking) {
    return db.transaction(async (tx) => {
      // 1. Check available seats
      const instance = await tx
        .select()
        .from(flightInstances)
        .where(eq(flightInstances.id, input.flightInstanceId))
        .limit(1);

      if (!instance[0]) throw new BadRequestError("Flight instance not found");
      if (instance[0].availableSeats < input.passengers.length) {
        throw new BadRequestError(
          `Not enough seats. Available: ${instance[0].availableSeats}, requested: ${input.passengers.length}`,
        );
      }
      if (instance[0].status !== "scheduled") {
        throw new BadRequestError("Flight is not available for booking");
      }

      // 2. Create booking
      const reference = generateReference();
      const [booking] = await tx
        .insert(bookings)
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
        flightInstanceId: input.flightInstanceId,
        passengerName: p.passengerName,
        seatNumber: p.seatNumber ?? null,
        price: String(input.price),
        status: "confirmed" as const,
      }));
      const createdTickets = await tx.insert(tickets).values(ticketRows).returning();

      // 4. Decrement seats atomically
      await tx
        .update(flightInstances)
        .set({ availableSeats: sql`${flightInstances.availableSeats} - ${input.passengers.length}` })
        .where(eq(flightInstances.id, input.flightInstanceId));

      return { booking, tickets: createdTickets };
    });
  },
};

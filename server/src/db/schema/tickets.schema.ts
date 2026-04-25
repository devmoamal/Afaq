import {
  pgTable,
  serial,
  integer,
  varchar,
  pgEnum,
  numeric,
  timestamp,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { bookingsTable } from "./bookings.schema";
import { flightsTable } from "./flights.schema";

export const ticketStatusEnum = pgEnum("ticket_status", [
  "confirmed",
  "cancelled",
  "awaiting",
]);

export const ticketsTable = pgTable("tickets", {
  id: serial("id").primaryKey(),
  bookingId: integer("booking_id")
    .notNull()
    .references(() => bookingsTable.id, { onDelete: "cascade" }),
  flightId: integer("flight_id")
    .notNull()
    .references(() => flightsTable.id, { onDelete: "restrict" }),
  passengerName: varchar("passenger_name", { length: 255 }).notNull(),
  seatNumber: varchar("seat_number", { length: 20 }),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  status: ticketStatusEnum("status").notNull().default("confirmed"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const ticketsRelations = relations(ticketsTable, ({ one }) => ({
  booking: one(bookingsTable, {
    fields: [ticketsTable.bookingId],
    references: [bookingsTable.id],
  }),
  flight: one(flightsTable, {
    fields: [ticketsTable.flightId],
    references: [flightsTable.id],
  }),
}));

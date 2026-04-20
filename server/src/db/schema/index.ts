import { pgTable, serial, varchar, integer, timestamp, pgEnum, numeric, text } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// ─── Enums ───────────────────────────────────────────────────────────────────

export const flightInstanceStatusEnum = pgEnum("flight_instance_status", [
  "scheduled",
  "delayed",
  "cancelled",
]);

export const ticketStatusEnum = pgEnum("ticket_status", [
  "confirmed",
  "cancelled",
]);

// ─── admins ──────────────────────────────────────────────────────────────────

export const admins = pgTable("admins", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  password: varchar("password", { length: 255 }).notNull(),
  name: varchar("name", { length: 255 }).notNull(),
});

// ─── aircrafts ───────────────────────────────────────────────────────────────

export const aircrafts = pgTable("aircrafts", {
  id: serial("id").primaryKey(),
  model: varchar("model", { length: 255 }).notNull(),
  totalSeats: integer("total_seats").notNull(),
});

// ─── flights ─────────────────────────────────────────────────────────────────

export const flights = pgTable("flights", {
  id: serial("id").primaryKey(),
  flightNumber: varchar("flight_number", { length: 50 }).notNull().unique(),
  origin: varchar("origin", { length: 100 }).notNull(),
  destination: varchar("destination", { length: 100 }).notNull(),
  durationMinutes: integer("duration_minutes").notNull(),
});

// ─── flight_instances ─────────────────────────────────────────────────────────

export const flightInstances = pgTable("flight_instances", {
  id: serial("id").primaryKey(),
  flightId: integer("flight_id").notNull().references(() => flights.id, { onDelete: "cascade" }),
  aircraftId: integer("aircraft_id").notNull().references(() => aircrafts.id, { onDelete: "restrict" }),
  departureTime: timestamp("departure_time", { withTimezone: true }).notNull(),
  arrivalTime: timestamp("arrival_time", { withTimezone: true }).notNull(),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  availableSeats: integer("available_seats").notNull(),
  status: flightInstanceStatusEnum("status").notNull().default("scheduled"),
});

// ─── bookings ────────────────────────────────────────────────────────────────

export const bookings = pgTable("bookings", {
  id: serial("id").primaryKey(),
  reference: varchar("reference", { length: 20 }).notNull().unique(),
  customerName: varchar("customer_name", { length: 255 }).notNull(),
  customerPhone: varchar("customer_phone", { length: 50 }).notNull(),
  customerEmail: varchar("customer_email", { length: 255 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

// ─── tickets ─────────────────────────────────────────────────────────────────

export const tickets = pgTable("tickets", {
  id: serial("id").primaryKey(),
  bookingId: integer("booking_id").notNull().references(() => bookings.id, { onDelete: "cascade" }),
  flightInstanceId: integer("flight_instance_id").notNull().references(() => flightInstances.id, { onDelete: "restrict" }),
  passengerName: varchar("passenger_name", { length: 255 }).notNull(),
  seatNumber: varchar("seat_number", { length: 20 }),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  status: ticketStatusEnum("status").notNull().default("confirmed"),
});

// ─── Relations ────────────────────────────────────────────────────────────────

export const flightInstancesRelations = relations(flightInstances, ({ one, many }) => ({
  flight: one(flights, { fields: [flightInstances.flightId], references: [flights.id] }),
  aircraft: one(aircrafts, { fields: [flightInstances.aircraftId], references: [aircrafts.id] }),
  tickets: many(tickets),
}));

export const flightsRelations = relations(flights, ({ many }) => ({
  instances: many(flightInstances),
}));

export const aircraftsRelations = relations(aircrafts, ({ many }) => ({
  instances: many(flightInstances),
}));

export const bookingsRelations = relations(bookings, ({ many }) => ({
  tickets: many(tickets),
}));

export const ticketsRelations = relations(tickets, ({ one }) => ({
  booking: one(bookings, { fields: [tickets.bookingId], references: [bookings.id] }),
  flightInstance: one(flightInstances, { fields: [tickets.flightInstanceId], references: [flightInstances.id] }),
}));

import {
  pgTable,
  serial,
  integer,
  timestamp,
  pgEnum,
  numeric,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { tripsTable } from "./trips.schema";
import { aircraftsTable } from "./aircrafts.schema";
import { ticketsTable } from "./tickets.schema";

export const flightStatusEnum = pgEnum("flight_status", [
  "scheduled",
  "delayed",
  "cancelled",
]);

export const flightsTable = pgTable("flights", {
  id: serial("id").primaryKey(),
  tripId: integer("trip_id")
    .notNull()
    .references(() => tripsTable.id, { onDelete: "cascade" }),
  aircraftId: integer("aircraft_id")
    .notNull()
    .references(() => aircraftsTable.id, { onDelete: "restrict" }),
  departureTime: timestamp("departure_time", { withTimezone: true }).notNull(),
  arrivalTime: timestamp("arrival_time", { withTimezone: true }).notNull(),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  availableSeats: integer("available_seats").notNull(),
  status: flightStatusEnum("status").notNull().default("scheduled"),
});

export const flightsRelations = relations(flightsTable, ({ one, many }) => ({
  trip: one(tripsTable, {
    fields: [flightsTable.tripId],
    references: [tripsTable.id],
  }),
  aircraft: one(aircraftsTable, {
    fields: [flightsTable.aircraftId],
    references: [aircraftsTable.id],
  }),
  tickets: many(ticketsTable),
}));

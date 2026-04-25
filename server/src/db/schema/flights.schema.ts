import {
  pgTable,
  serial,
  integer,
  timestamp,
  pgEnum,
  numeric,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { routesTable } from "./routes.schema";
import { aircraftsTable } from "./aircrafts.schema";
import { ticketsTable } from "./tickets.schema";

export const flightStatusEnum = pgEnum("flight_status", [
  "scheduled",
  "flying",
  "awaiting_arrival",
  "arrived",
  "delayed",
  "cancelled",
]);

export const flightsTable = pgTable("flights", {
  id: serial("id").primaryKey(),
  tripId: integer("trip_id")
    .notNull()
    .references(() => routesTable.id, { onDelete: "cascade" }),
  aircraftId: integer("aircraft_id")
    .notNull()
    .references(() => aircraftsTable.id, { onDelete: "restrict" }),
  departureTime: timestamp("departure_time", { withTimezone: true }).notNull(),
  arrivalTime: timestamp("arrival_time", { withTimezone: true }).notNull(),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  availableSeats: integer("available_seats").notNull(),
  status: flightStatusEnum("status").notNull().default("scheduled"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const flightsRelations = relations(flightsTable, ({ one, many }) => ({
  trip: one(routesTable, {
    fields: [flightsTable.tripId],
    references: [routesTable.id],
  }),
  aircraft: one(aircraftsTable, {
    fields: [flightsTable.aircraftId],
    references: [aircraftsTable.id],
  }),
  tickets: many(ticketsTable),
}));

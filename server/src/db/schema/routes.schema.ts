import { pgTable, serial, varchar, integer } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { flightsTable } from "./flights.schema";

export const routesTable = pgTable("routes", {
  id: serial("id").primaryKey(),
  flightNumber: varchar("flight_number", { length: 50 }).notNull().unique(),
  from: varchar("from", { length: 100 }).notNull(),
  to: varchar("to", { length: 100 }).notNull(),
  durationMinutes: integer("duration_minutes").notNull(),
});

export const routesRelations = relations(routesTable, ({ many }) => ({
  flights: many(flightsTable),
}));

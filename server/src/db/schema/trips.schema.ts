import { pgTable, serial, varchar, integer } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { flightsTable } from "./flights.schema";

export const tripsTable = pgTable("trips", {
  id: serial("id").primaryKey(),
  flightNumber: varchar("flight_number", { length: 50 }).notNull().unique(),
  origin: varchar("origin", { length: 100 }).notNull(),
  destination: varchar("destination", { length: 100 }).notNull(),
  durationMinutes: integer("duration_minutes").notNull(),
});

export const tripsRelations = relations(tripsTable, ({ many }) => ({
  flights: many(flightsTable),
}));

import { pgTable, serial, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { flightsTable } from "./flights.schema";

export const routesTable = pgTable("routes", {
  id: serial("id").primaryKey(),

  from: varchar("from", { length: 100 }).notNull(),
  to: varchar("to", { length: 100 }).notNull(),
  durationMinutes: integer("duration_minutes").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const routesRelations = relations(routesTable, ({ many }) => ({
  flights: many(flightsTable),
}));

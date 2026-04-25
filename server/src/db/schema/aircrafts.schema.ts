import { pgTable, serial, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { flightsTable } from "./flights.schema";

export const aircraftsTable = pgTable("aircrafts", {
  id: serial("id").primaryKey(),
  model: varchar("model", { length: 255 }).notNull(),
  totalSeats: integer("total_seats").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const aircraftsRelations = relations(aircraftsTable, ({ many }) => ({
  flights: many(flightsTable),
}));

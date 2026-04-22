import { pgTable, serial, varchar, integer } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { flightsTable } from "./flights.schema";

export const aircraftsTable = pgTable("aircrafts", {
  id: serial("id").primaryKey(),
  model: varchar("model", { length: 255 }).notNull(),
  totalSeats: integer("total_seats").notNull(),
});

export const aircraftsRelations = relations(aircraftsTable, ({ many }) => ({
  flights: many(flightsTable),
}));

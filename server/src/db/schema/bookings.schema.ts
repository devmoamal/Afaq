import { pgTable, serial, varchar, timestamp, numeric } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { ticketsTable } from "./tickets.schema";

export const bookingsTable = pgTable("bookings", {
  id: serial("id").primaryKey(),
  reference: varchar("reference", { length: 20 }).notNull().unique(),
  customerName: varchar("customer_name", { length: 255 }).notNull(),
  customerPhone: varchar("customer_phone", { length: 50 }).notNull(),
  customerEmail: varchar("customer_email", { length: 255 }).notNull(),
  totalPrice: numeric("total_price", { precision: 10, scale: 2 }).notNull().default("0"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const bookingsRelations = relations(bookingsTable, ({ many }) => ({
  tickets: many(ticketsTable),
}));

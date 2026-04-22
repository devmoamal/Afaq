import { pgTable, serial, boolean, timestamp, varchar } from "drizzle-orm/pg-core";

export const settingsTable = pgTable("settings", {
  id: serial("id").primaryKey(),
  isAirportClosed: boolean("is_airport_closed").notNull().default(false),
  isSystemInMaintenance: boolean("is_system_in_maintenance").notNull().default(false),
  airportName: varchar("airport_name", { length: 255 }),
  lastUpdated: timestamp("last_updated", { withTimezone: true }).notNull().defaultNow(),
});

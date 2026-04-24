import { AdminRole } from "@afaq/shared";
import { pgTable, serial, varchar } from "drizzle-orm/pg-core";

export const adminsTable = pgTable("admins", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  password: varchar("password", { length: 255 }).notNull(),
  role: varchar("role", { length: 50 })
    .$type<AdminRole>()
    .notNull()
    .default("Admin"),
});

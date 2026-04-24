import { db } from "@/db";
import { bookingsTable, ticketsTable, flightsTable, aircraftsTable, adminsTable } from "@/db/schema";
import { sql } from "drizzle-orm";

export const analyticsService = {
  async getDashboardStats() {
    const result = await db.execute(sql`
      SELECT 
        (SELECT COUNT(*) FROM ${adminsTable})::int as "totalUsers",
        (SELECT COUNT(*) FROM ${bookingsTable})::int as "totalBookings",
        (SELECT COUNT(*) FROM ${flightsTable})::int as "totalFlights",
        (SELECT COALESCE(SUM(price), 0) FROM ${ticketsTable} WHERE status = 'confirmed')::int as "totalRevenue",
        (SELECT COUNT(*) FROM ${aircraftsTable})::int as "totalAircrafts"
    `);
    const stats = result[0];

    // Mock trend data for charts as requested in the implementation plan
    const trends = {
      users: [12, 19, 3, 5, 2, 3, 7, 10, 15, 8, 12, 20],
      bookings: [30, 45, 28, 60, 33, 40, 50, 70, 40, 55, 65, 80],
      revenue: [1200, 1900, 800, 5000, 2000, 3000, 7000, 10000, 15000, 8000, 12000, 20000],
    };

    return {
      ...stats,
      trends,
    };
  },
};

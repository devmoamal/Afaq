import { db } from "@/db";
import { bookingsTable, flightsTable, aircraftsTable, adminsTable, ticketsTable } from "@/db/schema";
import { sql } from "drizzle-orm";

export const analyticsRepository = {
  async getBaseStats() {
    const [result] = await db.execute(sql`
      SELECT 
        (SELECT COUNT(*) FROM ${adminsTable})::int as "totalUsers",
        (SELECT COUNT(*) FROM ${bookingsTable})::int as "totalBookings",
        (SELECT COUNT(*) FROM ${flightsTable})::int as "totalFlights",
        (SELECT COALESCE(SUM(CAST(total_price AS NUMERIC)), 0) FROM ${bookingsTable})::float as "totalRevenue",
        (SELECT COUNT(*) FROM ${aircraftsTable})::int as "totalAircrafts"
    `);
    return result as any;
  },

  async getDailyTrends(days: number = 14) {
    const dailyBookings = await db.execute(sql`
      SELECT 
        DATE(created_at) as date,
        COUNT(*)::int as count
      FROM ${bookingsTable}
      WHERE created_at >= NOW() - INTERVAL '${sql.raw(days.toString())} days'
      GROUP BY DATE(created_at)
      ORDER BY date ASC
    `);

    const dailyRevenue = await db.execute(sql`
      SELECT 
        DATE(created_at) as date,
        SUM(CAST(total_price AS NUMERIC))::float as revenue
      FROM ${bookingsTable}
      WHERE created_at >= NOW() - INTERVAL '${sql.raw(days.toString())} days'
      GROUP BY DATE(created_at)
      ORDER BY date ASC
    `);

    const dailyTickets = await db.execute(sql`
      SELECT 
        DATE(created_at) as date,
        COUNT(*)::int as count
      FROM ${ticketsTable}
      WHERE created_at >= NOW() - INTERVAL '${sql.raw(days.toString())} days'
      GROUP BY DATE(created_at)
      ORDER BY date ASC
    `);

    return {
      dailyBookings: dailyBookings as any[],
      dailyRevenue: dailyRevenue as any[],
      dailyTickets: dailyTickets as any[],
    };
  },

  async getPeriodStats(days: number = 7, offsetDays: number = 0) {
    const start = `NOW() - INTERVAL '${days + offsetDays} days'`;
    const end = offsetDays > 0 ? `NOW() - INTERVAL '${offsetDays} days'` : `NOW()`;

    const [result] = await db.execute(sql`
      SELECT 
        (SELECT COUNT(*)::float FROM ${bookingsTable} WHERE created_at >= ${sql.raw(start)} AND created_at < ${sql.raw(end)}) as bookings,
        (SELECT COALESCE(SUM(CAST(total_price AS NUMERIC)), 0)::float FROM ${bookingsTable} WHERE created_at >= ${sql.raw(start)} AND created_at < ${sql.raw(end)}) as revenue,
        (SELECT COUNT(*)::float FROM ${flightsTable} WHERE created_at >= ${sql.raw(start)} AND created_at < ${sql.raw(end)}) as flights
    `);
    return result as any;
  }
};

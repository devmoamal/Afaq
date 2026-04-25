import { analyticsRepository } from "@/repositories/analytics.repository";

export const analyticsService = {
  async getDashboardStats() {
    const stats = await analyticsRepository.getBaseStats();
    const trendsRaw = await analyticsRepository.getDailyTrends(30);
    
    const currentPeriod = await analyticsRepository.getPeriodStats(1, 0);
    const previousPeriod = await analyticsRepository.getPeriodStats(1, 1);

    // Helper to fill in missing days with 0
    const fillMissingDays = (data: any[], key: string, days: number = 30) => {
      const result = [];
      for (let i = days - 1; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split("T")[0];
        const entry = data.find((d) => {
          const entryDate = d.date instanceof Date ? d.date.toISOString().split("T")[0] : d.date;
          return entryDate === dateStr;
        });
        result.push(entry ? Number(entry[key]) : 0);
      }
      return result;
    };

    const trends = {
      bookings: fillMissingDays(trendsRaw.dailyBookings, "count", 30),
      revenue: fillMissingDays(trendsRaw.dailyRevenue, "revenue", 30),
      tickets: fillMissingDays(trendsRaw.dailyTickets, "count", 30),
    };

    const calculatePercentage = (cur: number, pre: number) => {
      if (pre === 0) return null;
      return Math.round(((cur - pre) / pre) * 100);
    };

    const percentages = {
      bookings: calculatePercentage(Number(currentPeriod.bookings || 0), Number(previousPeriod.bookings || 0)),
      revenue: calculatePercentage(Number(currentPeriod.revenue || 0), Number(previousPeriod.revenue || 0)),
      flights: calculatePercentage(Number(currentPeriod.flights || 0), Number(previousPeriod.flights || 0)),
    };

    return {
      ...stats,
      trends,
      percentages,
    };
  },
};

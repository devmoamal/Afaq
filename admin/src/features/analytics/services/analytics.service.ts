import { api } from "@/lib/api";

export type DashboardStats = {
  totalUsers: number;
  totalBookings: number;
  totalFlights: number;
  totalRevenue: number;
  totalAircrafts: number;
  trends: {
    users: number[];
    bookings: number[];
    revenue: number[];
  };
};

export const analyticsService = {
  getStats: () => api.get<DashboardStats>("analytics/stats"),
};

import { useQuery } from "@tanstack/react-query";
import { bookingService } from "../services/booking.service";

export const useBookings = (page: number = 1, limit: number = 10) => {
  return useQuery({
    queryKey: ["bookings", page, limit],
    queryFn: () => bookingService.getAll(page, limit),
  });
};

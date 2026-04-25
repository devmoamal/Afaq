import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { bookingService } from "../services/booking.service";
import { toast } from "sonner";

export const useBookings = (page = 1, limit = 10, search = "", sortOrder = "desc") => {
  return useQuery({
    queryKey: ["bookings", page, limit, search, sortOrder],
    queryFn: () => bookingService.getAll(page, limit, search, sortOrder),
  });
};

export const useBookingTickets = (bookingId: number | null) => {
  return useQuery({
    queryKey: ["booking-tickets", bookingId],
    queryFn: () => bookingService.getTickets(bookingId!),
    enabled: !!bookingId,
  });
};

export const useCreateBooking = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => bookingService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
      queryClient.invalidateQueries({ queryKey: ["flights"] });
      queryClient.invalidateQueries({ queryKey: ["tickets"] });
      toast.success("Booking created successfully");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to create booking");
    },
  });
};

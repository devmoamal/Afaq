import { api } from "@/lib/api";

type CreateBooking = {
  flightInstanceId: number;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  passengers: { passengerName: string; seatNumber?: string }[];
  price: number;
};
type BookingResult = { booking: { reference: string; customerName: string } };

export const bookingService = {
  book: (data: CreateBooking) => api.post<BookingResult>("/public/book", data),
};

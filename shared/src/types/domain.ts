import { FLIGHT_STATUSES } from "../constants/flights";

export type FlightStatus = (typeof FLIGHT_STATUSES)[keyof typeof FLIGHT_STATUSES];
export type TicketStatus = "confirmed" | "cancelled";

export type Aircraft = {
  id: number;
  model: string;
  totalSeats: number;
};

export type Route = {
  id: number;
  flightNumber: string;
  from: string;
  to: string;
  durationMinutes: number;
};

export type Flight = {
  id: number;
  tripId: number;
  aircraftId: number;
  departureTime: string;
  arrivalTime: string;
  price: number;
  availableSeats: number;
  status: FlightStatus;
};

export type FlightWithDetails = {
  flights: Flight;
  routes: Route;
  aircrafts: Aircraft;
};

export type Booking = {
  id: number;
  reference: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  createdAt: string;
};

export type BookingWithTickets = Booking & {
  tickets: Ticket[];
};

export type Ticket = {
  id: number;
  bookingId: number;
  flightId: number;
  passengerName: string;
  seatNumber: string | null;
  price: number;
  status: TicketStatus;
};

export type TicketWithDetails = Ticket & {
  booking: Booking;
  flight: Flight & { route: Route };
};

export type PaginatedResponse<T> = {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

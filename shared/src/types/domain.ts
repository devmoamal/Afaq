import type { FlightStatus, TicketStatus } from "../validations";

export type Aircraft = {
  id: number;
  model: string;
  totalSeats: number;
};

export type Trip = {
  id: number;
  flightNumber: string;
  origin: string;
  destination: string;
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

export type FlightWithDetails = Flight & {
  trip: Trip;
  aircraft: Aircraft;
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
  flight: Flight & { trip: Trip };
};

export type PaginatedResponse<T> = {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

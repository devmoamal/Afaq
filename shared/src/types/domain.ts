import type { FlightInstanceStatus, TicketStatus } from "../validations";

export type Aircraft = {
  id: number;
  model: string;
  totalSeats: number;
};

export type Flight = {
  id: number;
  flightNumber: string;
  origin: string;
  destination: string;
  durationMinutes: number;
};

export type FlightInstance = {
  id: number;
  flightId: number;
  aircraftId: number;
  departureTime: string;
  arrivalTime: string;
  price: number;
  availableSeats: number;
  status: FlightInstanceStatus;
};

export type FlightInstanceWithDetails = FlightInstance & {
  flight: Flight;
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
  flightInstanceId: number;
  passengerName: string;
  seatNumber: string | null;
  price: number;
  status: TicketStatus;
};

export type TicketWithDetails = Ticket & {
  booking: Booking;
  flightInstance: FlightInstance & { flight: Flight };
};

export type PaginatedResponse<T> = {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

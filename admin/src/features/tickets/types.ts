import { Flight } from "../flights/types";
import { Trip } from "../trips/types";

export type TicketStatus = "confirmed" | "cancelled" | "pending";

export type Ticket = {
  id: number;
  bookingId: number;
  flightId: number;
  passengerName: string;
  seatNumber: string | null;
  price: string | number;
  status: TicketStatus;
  createdAt: string;
  updatedAt: string;
};

export type TicketWithDetails = Ticket & {
  flights: Flight;
  trips: Trip;
};

export type PaginatedTickets = {
  data: TicketWithDetails[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

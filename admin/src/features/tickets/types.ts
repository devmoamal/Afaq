import { Flight } from "../flights/types";
import { Trip as Route } from "../routes/types";


export type Ticket = {
  id: number;
  bookingId: number;
  flightId: number;
  passengerName: string;
  seatNumber: string | null;
  price: string | number;
  createdAt: string;
  updatedAt: string;
};

export type TicketWithDetails = Ticket & {
  flight: Flight & { trip: Route };
};

export type PaginatedTickets = {
  data: TicketWithDetails[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

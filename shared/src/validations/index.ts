import { z } from "zod";

export { z };

export const idParamSchema = z.object({
  id: z.string().transform(Number),
});

// ─── Auth ────────────────────────────────────────────────────────────────────

export const adminLoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

// ─── Aircraft ────────────────────────────────────────────────────────────────

export const createAircraftSchema = z.object({
  model: z.string().min(1),
  totalSeats: z.number().int().positive(),
});

export const updateAircraftSchema = createAircraftSchema.partial();

// ─── Trip ────────────────────────────────────────────────────────────────────

export const createTripSchema = z.object({
  flightNumber: z.string().min(1),
  origin: z.string().min(1),
  destination: z.string().min(1),
  durationMinutes: z.number().int().positive(),
});

export const updateTripSchema = createTripSchema.partial();

// ─── Flight ──────────────────────────────────────────────────────────────────

export const flightStatusValues = ["scheduled", "delayed", "cancelled"] as const;
export type FlightStatus = (typeof flightStatusValues)[number];

export const createFlightSchema = z.object({
  tripId: z.number().int().positive(),
  aircraftId: z.number().int().positive(),
  departureTime: z.string().datetime(),
  arrivalTime: z.string().datetime(),
  price: z.number().positive(),
  availableSeats: z.number().int().nonnegative(),
  status: z.enum(flightStatusValues).default("scheduled"),
});

export const updateFlightSchema = createFlightSchema.partial();

export const searchFlightsSchema = z.object({
  origin: z.string().min(1),
  destination: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

// ─── Booking ─────────────────────────────────────────────────────────────────

export const passengerSchema = z.object({
  passengerName: z.string().min(1),
  seatNumber: z.string().optional(),
});

export const createBookingSchema = z.object({
  flightId: z.number().int().positive(),
  customerName: z.string().min(1),
  customerPhone: z.string().min(1),
  customerEmail: z.string().email(),
  passengers: z.array(passengerSchema).min(1),
  price: z.number().positive(),
});

// ─── Ticket ──────────────────────────────────────────────────────────────────

export const ticketStatusValues = ["confirmed", "cancelled"] as const;
export type TicketStatus = (typeof ticketStatusValues)[number];

export const paginationSchema = z.object({
  page: z.string().optional().default("1").transform(Number),
  limit: z.string().optional().default("20").transform(Number),
});

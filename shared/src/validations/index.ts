import { z } from "zod";

export { z };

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

// ─── Flight ──────────────────────────────────────────────────────────────────

export const createFlightSchema = z.object({
  flightNumber: z.string().min(1),
  origin: z.string().min(1),
  destination: z.string().min(1),
  durationMinutes: z.number().int().positive(),
});

export const updateFlightSchema = createFlightSchema.partial();

// ─── Flight Instance ─────────────────────────────────────────────────────────

export const flightInstanceStatusValues = ["scheduled", "delayed", "cancelled"] as const;
export type FlightInstanceStatus = (typeof flightInstanceStatusValues)[number];

export const createFlightInstanceSchema = z.object({
  flightId: z.number().int().positive(),
  aircraftId: z.number().int().positive(),
  departureTime: z.string().datetime(),
  arrivalTime: z.string().datetime(),
  price: z.number().positive(),
  availableSeats: z.number().int().nonnegative(),
  status: z.enum(flightInstanceStatusValues).default("scheduled"),
});

export const updateFlightInstanceSchema = createFlightInstanceSchema.partial();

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
  flightInstanceId: z.number().int().positive(),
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

import { Trip as Route } from "../routes/types";
import { Aircraft } from "../aircrafts/types";

export type FlightStatus = "scheduled" | "delayed" | "cancelled" | "flying" | "awaiting_arrival" | "arrived";

export type Flight = {
  id: number;
  tripId: number;
  aircraftId: number;
  departureTime: string;
  arrivalTime: string;
  price: string | number;
  availableSeats: number;
  status: FlightStatus;
  createdAt: string;
  updatedAt: string;
};

export type FlightWithDetails = {
  flights: Flight;
  routes: Route;
  aircrafts: Aircraft;
};

export type CreateFlightPayload = {
  tripId: number;
  aircraftId: number;
  departureTime: string;
  arrivalTime: string;
  price: number;
  availableSeats: number;
  status?: FlightStatus;
};

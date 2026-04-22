import { Trip } from "../trips/types";
import { Aircraft } from "../aircrafts/types";

export type FlightStatus = "scheduled" | "delayed" | "cancelled";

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
  trips: Trip;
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

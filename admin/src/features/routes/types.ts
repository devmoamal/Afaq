export type Route = {
  id: number;
  flightNumber: string;
  from: string;
  to: string;
  durationMinutes: number;
  createdAt: string;
  updatedAt: string;
};

export type CreateRoutePayload = {
  flightNumber: string;
  from: string;
  to: string;
  durationMinutes: number;
};

// Alias for migration
export type Trip = Route;
export type CreateTripPayload = CreateRoutePayload;

export type Route = {
  id: number;

  from: string;
  to: string;
  durationMinutes: number;
  createdAt: string;
  updatedAt: string;
};

export type CreateRoutePayload = {

  from: string;
  to: string;
  durationMinutes: number;
};

// Alias for migration
export type Trip = Route;
export type CreateTripPayload = CreateRoutePayload;

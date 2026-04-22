export type Trip = {
  id: number;
  flightNumber: string;
  origin: string;
  destination: string;
  durationMinutes: number;
  createdAt: string;
  updatedAt: string;
};

export type CreateTripPayload = {
  flightNumber: string;
  origin: string;
  destination: string;
  durationMinutes: number;
};

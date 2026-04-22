export type Aircraft = {
  id: number;
  model: string;
  totalSeats: number;
  createdAt: string;
  updatedAt: string;
};

export type CreateAircraftPayload = {
  model: string;
  totalSeats: number;
};

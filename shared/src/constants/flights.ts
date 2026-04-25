export const FLIGHT_STATUSES = {
  SCHEDULED: "scheduled",
  FLYING: "flying",
  AWAITING_ARRIVAL: "awaiting_arrival",
  ARRIVED: "arrived",
  DELAYED: "delayed",
  CANCELLED: "cancelled",
} as const;

export const SEAT_LETTERS = ["A", "B", "C", "D", "E", "F"] as const;

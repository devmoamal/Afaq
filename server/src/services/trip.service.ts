import { tripRepository } from "@/repositories/trip.repository";
import { ensureExists } from "@/utils/assertions";
import type { createTripSchema, updateTripSchema } from "@afaq/shared";
import type { z } from "zod";

type CreateTrip = z.infer<typeof createTripSchema>;
type UpdateTrip = z.infer<typeof updateTripSchema>;

export const tripService = {
  async getAll() {
    return tripRepository.findAll();
  },

  async getById(id: number) {
    const trip = await tripRepository.findById(id);
    return ensureExists(trip, "Trip", id);
  },

  async create(data: CreateTrip) {
    return tripRepository.create(data);
  },

  async update(id: number, data: UpdateTrip) {
    const trip = await tripRepository.update(id, data);
    return ensureExists(trip, "Trip", id);
  },

  async delete(id: number) {
    const trip = await tripRepository.delete(id);
    return ensureExists(trip, "Trip", id);
  },
};

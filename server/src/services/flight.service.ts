import { flightRepository } from "@/repositories/flight.repository";
import { ensureExists } from "@/utils/assertions";
import type { createFlightSchema, updateFlightSchema } from "@afaq/shared";
import type { z } from "zod";

type CreateFlight = z.infer<typeof createFlightSchema>;
type UpdateFlight = z.infer<typeof updateFlightSchema>;

export const flightService = {
  async getAll() {
    return flightRepository.findAll();
  },

  async getById(id: number) {
    const flight = await flightRepository.findById(id);
    return ensureExists(flight, "Flight", id);
  },

  async searchPublic(origin: string, destination: string, date: string) {
    return flightRepository.search(origin, destination, date);
  },

  async create(data: CreateFlight) {
    return flightRepository.create(data);
  },

  async update(id: number, data: UpdateFlight) {
    const flight = await flightRepository.update(id, data);
    return ensureExists(flight, "Flight", id);
  },

  async delete(id: number) {
    const flight = await flightRepository.delete(id);
    return ensureExists(flight, "Flight", id);
  },
};

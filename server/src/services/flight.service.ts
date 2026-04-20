import { flightRepository } from "@/repositories/flight.repository";
import { NotFoundError } from "@/lib/error";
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
    if (!flight) throw new NotFoundError(`Flight ${id} not found`);
    return flight;
  },

  async create(data: CreateFlight) {
    return flightRepository.create(data);
  },

  async update(id: number, data: UpdateFlight) {
    const flight = await flightRepository.update(id, data);
    if (!flight) throw new NotFoundError(`Flight ${id} not found`);
    return flight;
  },

  async delete(id: number) {
    const flight = await flightRepository.delete(id);
    if (!flight) throw new NotFoundError(`Flight ${id} not found`);
    return flight;
  },
};

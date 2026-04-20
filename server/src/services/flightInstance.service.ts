import { flightInstanceRepository } from "@/repositories/flightInstance.repository";
import { NotFoundError } from "@/lib/error";
import type { createFlightInstanceSchema, updateFlightInstanceSchema } from "@afaq/shared";
import type { z } from "zod";

type CreateFlightInstance = z.infer<typeof createFlightInstanceSchema>;
type UpdateFlightInstance = z.infer<typeof updateFlightInstanceSchema>;

export const flightInstanceService = {
  async getAll() {
    return flightInstanceRepository.findAll();
  },

  async getById(id: number) {
    const instance = await flightInstanceRepository.findById(id);
    if (!instance) throw new NotFoundError(`Flight instance ${id} not found`);
    return instance;
  },

  async searchPublic(origin: string, destination: string, date: string) {
    return flightInstanceRepository.search(origin, destination, date);
  },

  async create(data: CreateFlightInstance) {
    return flightInstanceRepository.create(data);
  },

  async update(id: number, data: UpdateFlightInstance) {
    const instance = await flightInstanceRepository.update(id, data);
    if (!instance) throw new NotFoundError(`Flight instance ${id} not found`);
    return instance;
  },

  async delete(id: number) {
    const instance = await flightInstanceRepository.delete(id);
    if (!instance) throw new NotFoundError(`Flight instance ${id} not found`);
    return instance;
  },
};

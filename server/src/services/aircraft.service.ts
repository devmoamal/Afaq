import { aircraftRepository } from "@/repositories/aircraft.repository";
import { NotFoundError } from "@/lib/error";
import type { createAircraftSchema, updateAircraftSchema } from "@afaq/shared";
import type { z } from "zod";

type CreateAircraft = z.infer<typeof createAircraftSchema>;
type UpdateAircraft = z.infer<typeof updateAircraftSchema>;

export const aircraftService = {
  async getAll() {
    return aircraftRepository.findAll();
  },

  async getById(id: number) {
    const aircraft = await aircraftRepository.findById(id);
    if (!aircraft) throw new NotFoundError(`Aircraft ${id} not found`);
    return aircraft;
  },

  async create(data: CreateAircraft) {
    return aircraftRepository.create(data);
  },

  async update(id: number, data: UpdateAircraft) {
    const aircraft = await aircraftRepository.update(id, data);
    if (!aircraft) throw new NotFoundError(`Aircraft ${id} not found`);
    return aircraft;
  },

  async delete(id: number) {
    const aircraft = await aircraftRepository.delete(id);
    if (!aircraft) throw new NotFoundError(`Aircraft ${id} not found`);
    return aircraft;
  },
};

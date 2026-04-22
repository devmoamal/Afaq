import { aircraftRepository } from "@/repositories/aircraft.repository";
import { ensureExists } from "@/utils/assertions";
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
    return ensureExists(aircraft, "Aircraft", id);
  },

  async create(data: CreateAircraft) {
    return aircraftRepository.create(data);
  },

  async update(id: number, data: UpdateAircraft) {
    const aircraft = await aircraftRepository.update(id, data);
    return ensureExists(aircraft, "Aircraft", id);
  },

  async delete(id: number) {
    const aircraft = await aircraftRepository.delete(id);
    return ensureExists(aircraft, "Aircraft", id);
  },
};

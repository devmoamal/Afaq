import { flightRepository } from "@/repositories/flight.repository";
import { ensureExists } from "@/utils/assertions";
import { paginateResponse } from "@/utils";
import {
  createFlightSchema,
  updateFlightSchema,
  type FlightStatus,
} from "@afaq/shared";
import type { z } from "zod";

type CreateFlight = z.infer<typeof createFlightSchema>;
type UpdateFlight = z.infer<typeof updateFlightSchema>;

export const flightService = {
  async getAll(
    page: number,
    limit: number,
    search?: string,
    sortOrder: "asc" | "desc" = "desc",
    status?: FlightStatus,
  ) {
    const { data, total } = await flightRepository.findAll(
      page,
      limit,
      search,
      sortOrder,
      status,
    );
    return paginateResponse(data, total, page, limit);
  },

  async getById(id: number) {
    const flight = await flightRepository.findById(id);
    return ensureExists(flight, "Flight", id);
  },

  async searchPublic(from: string, to: string, date: string) {
    return flightRepository.search(from, to, date);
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

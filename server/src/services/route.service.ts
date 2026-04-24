import { routeRepository } from "@/repositories/route.repository";
import { ensureExists } from "@/utils/assertions";
import { paginateResponse } from "@/utils";
import type { createTripSchema, updateTripSchema } from "@afaq/shared";
import type { z } from "zod";

type CreateTrip = z.infer<typeof createTripSchema>;
type UpdateTrip = z.infer<typeof updateTripSchema>;

export const routeService = {
  async getAll(
    page: number,
    limit: number,
    search?: string,
    sortOrder: "asc" | "desc" = "desc",
  ) {
    const { data, total } = await routeRepository.findAll(
      page,
      limit,
      search,
      sortOrder,
    );
    return paginateResponse(data, total, page, limit);
  },

  async getById(id: number) {
    const route = await routeRepository.findById(id);
    return ensureExists(route, "Route", id);
  },

  async create(data: CreateTrip) {
    return routeRepository.create(data);
  },

  async update(id: number, data: UpdateTrip) {
    const route = await routeRepository.update(id, data);
    return ensureExists(route, "Route", id);
  },

  async delete(id: number) {
    const route = await routeRepository.delete(id);
    return ensureExists(route, "Route", id);
  },
};

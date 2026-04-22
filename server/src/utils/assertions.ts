import { NotFoundError } from "@/lib/error";

/**
 * Ensures that an item exists, otherwise throws a NotFoundError.
 * @param item The item to check
 * @param name The name of the entity for the error message
 * @param id The ID of the entity for the error message
 */
export function ensureExists<T>(item: T | null | undefined, name: string, id: string | number): T {
  if (!item) {
    throw new NotFoundError(`${name} ${id} not found`);
  }
  return item;
}

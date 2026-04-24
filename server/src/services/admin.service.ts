import { db } from "@/db";
import { adminsTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import { ensureExists } from "@/utils/assertions";
import { encryptPassword } from "@/utils/password";
import { adminRepository } from "@/repositories/admin.repository";
import { paginateResponse } from "@/utils";

export const adminService = {
  async getAll(
    page: number,
    limit: number,
    search?: string,
    sortOrder: "asc" | "desc" = "desc",
  ) {
    const { data, total } = await adminRepository.findAll(
      page,
      limit,
      search,
      sortOrder,
    );
    return paginateResponse(data, total, page, limit);
  },

  async getById(id: number) {
    const [admin] = await db
      .select()
      .from(adminsTable)
      .where(eq(adminsTable.id, id));
    return ensureExists(admin, "Administrator", id);
  },

  async create(data: any) {
    const hashedPassword = await encryptPassword(data.password);
    const [admin] = await db
      .insert(adminsTable)
      .values({ ...data, password: hashedPassword })
      .returning();
    return admin;
  },

  async update(id: number, data: any) {
    const updateData = { ...data };
    if (updateData.password) {
      updateData.password = await encryptPassword(updateData.password);
    }

    const [updated] = await db
      .update(adminsTable)
      .set(updateData)
      .where(eq(adminsTable.id, id))
      .returning();
    return ensureExists(updated, "Administrator", id);
  },

  async delete(id: number) {
    const [deleted] = await db
      .delete(adminsTable)
      .where(eq(adminsTable.id, id))
      .returning();
    return ensureExists(deleted, "Administrator", id);
  },
};

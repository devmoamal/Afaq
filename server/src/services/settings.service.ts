import { db } from "@/db";
import { settingsTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import { ensureExists } from "@/utils/assertions";

export const settingsService = {
  async getSettings() {
    let [settings] = await db.select().from(settingsTable).limit(1);
    
    if (!settings) {
      // Initialize with defaults if not exists
      [settings] = await db.insert(settingsTable).values({
        airportName: "Afaq International",
        isAirportClosed: false,
        isSystemInMaintenance: false,
      }).returning();
    }
    
    return settings;
  },

  async updateSettings(data: any) {
    const current = await this.getSettings();
    const [updated] = await db
      .update(settingsTable)
      .set({ ...data, lastUpdated: new Date() })
      .where(eq(settingsTable.id, current.id))
      .returning();
    return ensureExists(updated, "Application Settings", current.id);
  },
};

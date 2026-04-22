export type Settings = {
  id: number;
  isAirportClosed: boolean;
  isSystemInMaintenance: boolean;
  airportName: string;
  lastUpdated: string;
};

export type UpdateSettingsPayload = Partial<Omit<Settings, "id" | "lastUpdated">>;

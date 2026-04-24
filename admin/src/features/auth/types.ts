import { AdminRole } from "@afaq/shared";

export interface LoginResult {
  admin: {
    id: number;
    email: string;
    name: string;
    role: AdminRole;
  };
  token: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

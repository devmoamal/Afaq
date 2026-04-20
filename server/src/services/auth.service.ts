import bcrypt from "bcryptjs";
import { adminRepository } from "@/repositories/admin.repository";
import { signToken } from "@/lib/jwt";
import { AuthorizationError } from "@/lib/error";

export const authService = {
  async login(email: string, password: string) {
    const admin = await adminRepository.findByEmail(email);
    if (!admin) throw new AuthorizationError("Invalid credentials");

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) throw new AuthorizationError("Invalid credentials");

    const token = signToken({ id: admin.id, email: admin.email, name: admin.name });
    return { token, admin: { id: admin.id, email: admin.email, name: admin.name } };
  },
};

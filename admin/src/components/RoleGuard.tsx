import { ReactNode } from "react";
import { useAuthStore } from "@/features/auth/stores/auth.store";
import { Ban } from "lucide-react";

interface RoleGuardProps {
  children: ReactNode;
  allowedRoles: ("Owner" | "Admin" | "Booker")[];
}

export function RoleGuard({ children, allowedRoles }: RoleGuardProps) {
  const adminUser = useAuthStore((state) => state.adminUser);
  const userRole = adminUser?.role || "Booker";

  if (!allowedRoles.includes(userRole)) {
    return (
        <div className="flex flex-col items-center justify-center h-[calc(100vh-60px)] space-y-4 bg-zinc-50/50">
            <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-red-500">
                <Ban size={20} />
            </div>
            <div className="text-center space-y-1">
                <h3 className="text-sm font-bold text-black">Access Denied</h3>
                <p className="text-[11px] text-zinc-400 font-medium max-w-[200px]">You do not have permission to access this module.</p>
            </div>
        </div>
    );
  }

  return <>{children}</>;
}

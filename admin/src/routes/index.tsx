import { createFileRoute, redirect } from "@tanstack/react-router";
import { useAuthStore } from "@/features/auth/stores/auth.store";

export const Route = createFileRoute("/")({
  beforeLoad: () => {
    const auth = useAuthStore.getState();
    if (auth.isAuthenticated) {
        if (auth.adminUser?.role === "Booker") {
            throw redirect({ to: "/flights" });
        }
        throw redirect({ to: "/dashboard" });
    }
    throw redirect({ to: "/login" });
  },
  component: () => null,
});

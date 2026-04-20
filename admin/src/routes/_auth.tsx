// @ts-nocheck
import { createFileRoute, redirect, Outlet, Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useAuthStore } from "@/stores/auth.store";
import {
  LayoutDashboard, Plane, PlaneTakeoff, Calendar, Ticket, BookOpen, LogOut, Menu, X,
} from "lucide-react";
import { useState } from "react";
import clsx from "clsx";
import { ThemeToggle } from "@/components/ThemeToggle";

export const Route = createFileRoute("/_auth")({
  beforeLoad: () => {
    if (!useAuthStore.getState().isAuthenticated()) {
      throw redirect({ to: "/login" });
    }
  },
  component: AuthLayout,
});

const NAV_ITEMS = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/aircrafts", label: "Aircrafts", icon: Plane },
  { to: "/flights", label: "Flights", icon: PlaneTakeoff },
  { to: "/flight-instances", label: "Schedules", icon: Calendar },
  { to: "/bookings", label: "Bookings", icon: BookOpen },
  { to: "/tickets", label: "Tickets", icon: Ticket },
] as const;

function AuthLayout() {
  const { admin, logout } = useAuthStore();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;

  const handleLogout = () => {
    logout();
    navigate({ to: "/login" });
  };

  return (
    <div className="flex h-screen bg-surface-muted text-text-primary overflow-hidden font-sans transition-colors duration-200">
      {/* Sidebar */}
      <aside
        className={clsx(
          "fixed inset-y-0 left-0 z-50 w-64 bg-surface border-r border-border flex flex-col transition-transform duration-300 shadow-[2px_0_24px_rgba(0,0,0,0.02)] dark:shadow-[2px_0_24px_rgba(0,0,0,0.1)]",
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        <div className="flex items-center gap-3 px-6 py-5 border-b border-border">
          <div className="w-9 h-9 rounded-xl bg-brand flex items-center justify-center shrink-0 shadow shadow-brand/20">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </div>
          <div>
            <p className="font-bold text-text-primary leading-none">Afaq Admin</p>
            <p className="text-xs text-text-secondary mt-0.5 font-medium">Technical Atelier</p>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className={clsx(
                "flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-colors",
                pathname === to
                  ? "bg-surface-soft text-brand font-semibold shadow-xs"
                  : "text-text-secondary hover:text-text-primary hover:bg-surface-soft/50",
              )}
              onClick={() => setSidebarOpen(false)}
            >
              <Icon size={18} className={pathname === to ? "text-brand" : "text-text-secondary opacity-80"} />
              {label}
            </Link>
          ))}
        </nav>

        <div className="px-3 py-4 border-t border-border">
          <div className="flex items-center gap-3 px-3 py-3 rounded-xl bg-surface-soft mb-2 border border-border/40">
            <div className="w-8 h-8 rounded-full bg-brand/10 flex items-center justify-center text-brand font-bold text-sm">
              {admin?.name?.[0]?.toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-text-primary truncate">{admin?.name}</p>
              <p className="text-xs text-text-secondary truncate">{admin?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 px-3 py-2.5 w-full rounded-xl text-sm font-medium text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
          >
            <LogOut size={16} />
            Sign out
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/20 dark:bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0 lg:ml-64 bg-surface-muted transition-colors duration-200">
        <header className="h-16 bg-surface/50 backdrop-blur border-b border-border flex items-center px-6 gap-4 shrink-0 transition-colors duration-200 shadow-xs">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden text-text-secondary hover:text-text-primary transition"
          >
            <Menu size={22} />
          </button>
          
          <h2 className="text-text-primary text-sm font-semibold">
            {NAV_ITEMS.find((n) => n.to === pathname)?.label ?? ""}
          </h2>
          
          <div className="ml-auto flex items-center gap-3">
             <ThemeToggle />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <div className="max-w-6xl mx-auto w-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

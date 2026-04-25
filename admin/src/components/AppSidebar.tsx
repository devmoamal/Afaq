import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupContent,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  ShieldCheck,
  Plane,
  Calendar,
  PlaneTakeoff,
  BookOpen,
  Ticket,
  Settings,
} from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";
import { useAuthStore } from "@/features/auth/stores/auth.store";

const NAV_ITEMS = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admins", label: "Admins", icon: ShieldCheck },
  { to: "/aircrafts", label: "Aircrafts", icon: Plane },
  { to: "/routes", label: "Routes", icon: Calendar },
  { to: "/flights", label: "Flights", icon: PlaneTakeoff },
  { to: "/bookings", label: "Bookings", icon: BookOpen },
  { to: "/tickets", label: "Tickets", icon: Ticket },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;

export function AppSidebar() {
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;
  const adminUser = useAuthStore((state) => state.adminUser);
  const role = adminUser?.role || "Booker";

  const visibleItems = NAV_ITEMS.filter((item) => {
    if (role === "Owner") return true;
    if (role === "Admin") return item.to !== "/admins";
    if (role === "Booker")
      return (
        item.to === "/bookings" ||
        item.to === "/tickets" ||
        item.to === "/dashboard" ||
        item.to === "/flights" ||
        item.to === "/routes"
      );
    return false;
  });

  return (
    <Sidebar
      className="border-r border-zinc-200 bg-zinc-50/50 backdrop-blur-sm"
    >
      <SidebarHeader className="h-16 px-6 flex flex-row items-center border-b border-zinc-100/50">
        <div className="flex items-center gap-3">
          <img
            src="/images/afaq_blue_logo.png"
            alt="Afaq Logo"
            className="h-6 w-auto"
          />
          <span className="text-[10px] font-bold text-black uppercase tracking-[0.2em] leading-none">
            Admin Panel
          </span>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 py-4 flex flex-col justify-between">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="gap-0.5">
              {visibleItems.map(({ to, label, icon: Icon }) => (
                <SidebarMenuItem key={to}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === to || pathname.startsWith(to)}
                    className="h-9 px-3 rounded-md hover:bg-zinc-200/50 text-black/60 data-[active=true]:bg-accent-blue data-[active=true]:text-white transition-all duration-150 cursor-pointer"
                  >
                    <Link
                      to={to}
                      className="flex items-center gap-3 w-full cursor-pointer"
                    >
                      <Icon size={16} className="shrink-0" />
                      <span className="text-xs font-semibold">{label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

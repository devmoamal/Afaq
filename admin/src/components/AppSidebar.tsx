import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupContent,
  SidebarFooter,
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
    if (role === "Booker") {
      return (
        item.to === "/bookings" ||
        item.to === "/tickets" ||
        item.to === "/flights"
      );
    }
    return false;
  });

  return (
    <Sidebar className="border-r border-zinc-100 bg-white">
      <SidebarHeader className="h-14 px-5 flex flex-row items-center gap-2.5 border-b border-zinc-100">
        <img
          src="/images/afaq_blue_logo.png"
          alt="Afaq Logo"
          className="h-5 w-auto"
        />
        <span className="text-[14px] font-bold text-zinc-900 tracking-tight mt-0.5">Admin Panel</span>
      </SidebarHeader>

      <SidebarContent className="px-3 py-4">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="gap-0.5">
              {visibleItems.map(({ to, label, icon: Icon }) => (
                <SidebarMenuItem key={to}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === to || pathname.startsWith(to + "/")}
                    className="h-9 px-3 rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100/70 data-[active=true]:bg-accent-blue data-[active=true]:text-white transition-colors duration-150 cursor-pointer"
                  >
                    <Link
                      to={to}
                      className="flex items-center gap-3 w-full cursor-pointer"
                    >
                      <Icon size={15} className="shrink-0" />
                      <span className="text-[13px] font-medium">{label}</span>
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

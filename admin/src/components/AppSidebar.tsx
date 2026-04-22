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

const NAV_ITEMS = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admins", label: "Admins", icon: ShieldCheck },
  { to: "/aircrafts", label: "Aircrafts", icon: Plane },
  { to: "/trips", label: "Trips", icon: Calendar },
  { to: "/flights", label: "Flights", icon: PlaneTakeoff },
  { to: "/bookings", label: "Bookings", icon: BookOpen },
  { to: "/tickets", label: "Tickets", icon: Ticket },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;

export function AppSidebar() {
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;

  return (
    <Sidebar
      collapsible="none"
      className="border-r border-zinc-200 bg-zinc-50/50 backdrop-blur-sm"
    >
      <SidebarHeader className="h-14 px-4 flex flex-row items-center border-b border-zinc-100">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-accent-blue flex items-center justify-center text-white font-bold text-xs italic">
            A
          </div>
          <span className="font-bold text-sm tracking-tight text-black leading-none">
            Afaq Admin
          </span>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 py-4">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="gap-0.5">
              {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
                <SidebarMenuItem key={to}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === to || pathname.startsWith(to)}
                    className="h-9 px-3 rounded-md hover:bg-zinc-200/50 text-black/60 data-[active=true]:bg-accent-blue data-[active=true]:text-white transition-all duration-150"
                  >
                    <Link to={to} className="flex items-center gap-3 w-full">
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

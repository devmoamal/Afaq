import { createFileRoute, redirect, Outlet, useNavigate } from "@tanstack/react-router";
import { useAuthStore } from "@/features/auth/stores/auth.store";
import { AppSidebar } from "@/components/AppSidebar";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { LogOut } from "lucide-react";

export const Route = createFileRoute("/_auth")({
  beforeLoad: () => {
    if (!useAuthStore.getState().isAuthenticated) {
      throw redirect({ to: "/login" });
    }
  },
  component: AuthLayout,
});

function AuthLayout() {
  const { adminUser, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate({ to: "/login" });
  };

  return (
    <TooltipProvider>
      <SidebarProvider>
        <div className="flex h-screen w-full bg-white text-zinc-950 overflow-hidden font-sans selection:bg-accent-blue/10 selection:text-accent-blue">
          <AppSidebar />
          
          <SidebarInset className="flex flex-col min-w-0 bg-zinc-50/50">
            <header className="h-14 flex items-center px-4 shrink-0 z-30 sticky top-0 bg-white border-b border-zinc-100">
              <SidebarTrigger className="md:hidden mr-2" />
              <div className="flex-1 min-w-0" />
              
              <div className="flex items-center gap-4">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <button className="flex items-center gap-3 p-1.5 rounded-xl hover:bg-zinc-50 transition-all outline-none group border border-transparent hover:border-zinc-100 cursor-pointer">
                            <div className="flex flex-col items-end mr-1">
                                <span className="text-[11px] font-bold text-zinc-900 leading-none">{adminUser?.name}</span>
                                <span className="text-[10px] font-medium text-zinc-400 mt-1 leading-none px-1.5 py-0.5 bg-zinc-50 rounded border border-zinc-100 capitalize">{adminUser?.role ?? "Admin"}</span>
                            </div>
                            <Avatar className="h-8 w-8 border border-zinc-200 group-hover:border-accent-blue/30 transition-colors">
                            <AvatarFallback className="bg-accent-blue text-white font-bold text-[10px] uppercase">
                                {adminUser?.name?.[0]}
                            </AvatarFallback>
                            </Avatar>
                        </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-40 mt-1.5 p-1 bg-white border-zinc-200 rounded-lg shadow-none animate-in fade-in slide-in-from-top-1">
                        <DropdownMenuItem 
                            onClick={handleLogout}
                            className="flex items-center justify-between px-2.5 py-2 rounded-md text-[11px] font-semibold text-red-500 hover:bg-red-50 hover:text-red-600 cursor-pointer transition-colors outline-none"
                        >
                            Sign Out
                            <LogOut size={11} />
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </header>

            <main className="flex-1 overflow-y-auto scroll-smooth">
              <div className="animate-fade-in">
                <Outlet />
              </div>
            </main>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </TooltipProvider>
  );
}

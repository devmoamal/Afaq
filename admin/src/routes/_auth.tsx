import { createFileRoute, redirect, Outlet } from "@tanstack/react-router";
import { useAuthStore } from "@/features/auth/stores/auth.store";
import { AppSidebar } from "@/components/AppSidebar";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export const Route = createFileRoute("/_auth")({
  beforeLoad: () => {
    if (!useAuthStore.getState().isAuthenticated) {
      throw redirect({ to: "/login" });
    }
  },
  component: AuthLayout,
});

function AuthLayout() {
  const { adminUser } = useAuthStore();

  return (
    <TooltipProvider>
      <SidebarProvider>
        <div className="flex h-screen w-full bg-white text-zinc-950 overflow-hidden font-sans selection:bg-accent-blue/10 selection:text-accent-blue">
          <AppSidebar />
          
          <SidebarInset className="flex flex-col min-w-0 bg-white">
            <header className="h-14 flex items-center px-6 shrink-0 z-30 sticky top-0 bg-white border-b border-zinc-100">
              <div className="flex-1 min-w-0" />
              
              <div className="flex items-center gap-4">
                 <div className="flex items-center gap-3">
                    <div className="flex flex-col items-end mr-1">
                        <span className="text-[11px] font-bold text-zinc-900 leading-none">{adminUser?.name}</span>
                        <span className="text-[9px] font-semibold text-zinc-400 mt-0.5 leading-none px-1.5 py-0.5 bg-zinc-50 rounded border border-zinc-100 uppercase tracking-tighter">Admin</span>
                    </div>
                    <Avatar className="h-8 w-8 border border-zinc-200">
                      <AvatarFallback className="bg-accent-blue text-white font-bold text-[10px] uppercase">
                        {adminUser?.name?.[0]}
                      </AvatarFallback>
                    </Avatar>
                 </div>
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

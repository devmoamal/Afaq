// @ts-nocheck
import { createRootRouteWithContext, Outlet, Link } from "@tanstack/react-router";
import type { QueryClient } from "@tanstack/react-query";
import { ThemeToggle } from "@/components/ThemeToggle";

type RouterContext = { queryClient: QueryClient };

function RootLayout() {
  return (
    <div className="min-h-screen bg-surface text-text-primary transition-colors duration-200 font-sans">
      <header className="border-b border-border bg-surface-soft/80 backdrop-blur sticky top-0 z-40 transition-colors duration-200">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-brand flex items-center justify-center shadow shadow-brand/20">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </div>
            <span className="text-lg font-bold">Afaq Airlines</span>
          </Link>
          <div className="flex flex-1 items-center justify-end gap-x-4">
             <ThemeToggle />
          </div>
        </div>
      </header>
      <Outlet />
    </div>
  );
}

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootLayout,
});

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider, createRouter } from "@tanstack/react-router";
import { routeTree } from "@/routeTree.gen";
import { Modal } from "@/components/Modal";
import { Toaster } from "sonner";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 30_000,
    },
  },
});

const router = createRouter({
  routeTree,
  context: { queryClient },
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <Modal />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
            fontSize: "12px",
            fontWeight: "600",
            borderRadius: "10px",
            border: "1px solid #e4e4e7",
            boxShadow: "none",
            padding: "12px 14px",
          },
        }}
      />
    </QueryClientProvider>
  );
}

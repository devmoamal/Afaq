import { createRootRouteWithContext } from "@tanstack/react-router";
import type { QueryClient } from "@tanstack/react-query";

type RouterContext = { queryClient: QueryClient };

function RootLayout() {
  return <></>;
}

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootLayout,
});

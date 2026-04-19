import { Skeleton } from "@/components/ui/skeleton";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { Layout } from "./components/Layout";

// Lazy-load pages
const AboutPage = lazy(() => import("./pages/About"));
const WorksPage = lazy(() => import("./pages/Works"));
const MapPage = lazy(() => import("./pages/TrafficMap"));
const EventsPage = lazy(() => import("./pages/Events"));
const MorePage = lazy(() => import("./pages/More"));
const WeatherPage = lazy(() => import("./pages/Weather"));
const ComplaintPage = lazy(() => import("./pages/Complaint"));
const HealthcarePage = lazy(() => import("./pages/Healthcare"));

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 1000 * 60 * 5 } },
});

function PageLoader() {
  return (
    <div className="p-4 space-y-3">
      <Skeleton className="h-6 w-1/2" />
      <Skeleton className="h-32 w-full rounded-xl" />
      <Skeleton className="h-32 w-full rounded-xl" />
    </div>
  );
}

const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </Layout>
  ),
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => <AboutPage />,
});
const worksRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/works",
  component: () => <WorksPage />,
});
const mapRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/map",
  component: () => <MapPage />,
});
const eventsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/events",
  component: () => <EventsPage />,
});
const moreRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/more",
  component: () => <MorePage />,
});
const weatherRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/weather",
  component: () => <WeatherPage />,
});
const complaintRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/complaint",
  component: () => <ComplaintPage />,
});
const healthcareRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/healthcare",
  component: () => <HealthcarePage />,
});

const routeTree = rootRoute.addChildren([
  aboutRoute,
  worksRoute,
  mapRoute,
  eventsRoute,
  moreRoute,
  weatherRoute,
  complaintRoute,
  healthcareRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}

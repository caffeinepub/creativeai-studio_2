import { Toaster } from "@/components/ui/sonner";
import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { Outlet } from "@tanstack/react-router";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import Dashboard from "./pages/Dashboard";
import Gallery from "./pages/Gallery";
import ImageGenerator from "./pages/ImageGenerator";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Pricing from "./pages/Pricing";
import VideoGenerator from "./pages/VideoGenerator";

// Root route
const rootRoute = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <Toaster />
    </>
  ),
});

// Public routes
const landingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Landing,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: Login,
});

const pricingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/pricing",
  component: Pricing,
});

// Protected route helper
function requireAuth() {
  // We'll handle redirects inside components using useEffect
  return undefined;
}

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: Dashboard,
  beforeLoad: requireAuth,
});

const imageGenRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/generate/image",
  component: ImageGenerator,
  beforeLoad: requireAuth,
});

const videoGenRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/generate/video",
  component: VideoGenerator,
  beforeLoad: requireAuth,
});

const galleryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/gallery",
  component: Gallery,
  beforeLoad: requireAuth,
});

const routeTree = rootRoute.addChildren([
  landingRoute,
  loginRoute,
  pricingRoute,
  dashboardRoute,
  imageGenRoute,
  videoGenRoute,
  galleryRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}

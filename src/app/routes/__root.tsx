import { createRootRoute, Outlet } from "@tanstack/react-router";
import { NotFoundPage } from "#src/pages/not-found";

export const Route = createRootRoute({
  component: Outlet,
  notFoundComponent: NotFoundPage,
});

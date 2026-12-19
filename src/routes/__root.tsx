import { createRootRoute, Link, Outlet } from "@tanstack/react-router";

export const Route = createRootRoute({
  component: Outlet,
  notFoundComponent: () => (
    <main className="wrap not-found">
      <h1>Страница не найдена</h1>
      <Link to="/">Вернуться к занятиям</Link>
    </main>
  ),
});

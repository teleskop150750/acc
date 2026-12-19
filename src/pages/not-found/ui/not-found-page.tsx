import { Link } from "@tanstack/react-router";

export function NotFoundPage() {
  return (
    <main className="wrap not-found">
      <h1>Страница не найдена</h1>
      <Link to="/">Вернуться к занятиям</Link>
    </main>
  );
}

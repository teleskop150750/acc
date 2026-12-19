import layout from "#src/shared/ui/layout/layout.module.css";
import { Link } from "@tanstack/react-router";

export function NotFoundPage() {
  return (
    <main className={`${layout.wrap} ${layout.notFound}`}>
      <h1>Страница не найдена</h1>
      <Link className={layout.notFoundLink} to="/">
        Вернуться к занятиям
      </Link>
    </main>
  );
}

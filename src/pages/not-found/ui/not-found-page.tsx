import styles from "#src/shared/ui/layout/layout.module.css";
import { Link } from "@tanstack/react-router";

export function NotFoundPage() {
  return (
    <main className={`${styles.wrap} ${styles["not-found"]}`}>
      <h1>Страница не найдена</h1>
      <Link className={styles["not-found-link"]} to="/">
        Вернуться к занятиям
      </Link>
    </main>
  );
}

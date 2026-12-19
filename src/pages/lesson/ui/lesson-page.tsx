import styles from "#src/shared/ui/layout/layout.module.css";
import { Link, useParams } from "@tanstack/react-router";
import { Header } from "#src/shared/ui/site-header";
import { lessons } from "#src/entities/lesson";
import { LessonView } from "./lesson-view";

export function LessonPage() {
  const { lessonId } = useParams({ from: "/lesson/$lessonId" });
  const lesson = lessons.find((item) => item.id === lessonId);
  if (!lesson)
    return (
      <>
        <Header />
        <main className={`${styles.wrap} ${styles["not-found"]}`}>
          <h1>Занятие не найдено</h1>
          <Link className={styles["not-found-link"]} to="/">
            Вернуться к занятиям
          </Link>
        </main>
      </>
    );
  return <LessonView key={lesson.id} lesson={lesson} />;
}

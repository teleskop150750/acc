import { Link, useParams } from "@tanstack/react-router";
import { Header } from "@/shared/ui/site-header";
import { lessons } from "@/entities/lesson";
import { LessonView } from "./lesson-view";

export function LessonPage() {
  const { lessonId } = useParams({ from: "/lesson/$lessonId" });
  const lesson = lessons.find((item) => item.id === lessonId);
  if (!lesson)
    return (
      <>
        <Header />
        <main className="wrap not-found">
          <h1>Занятие не найдено</h1>
          <Link to="/">Вернуться к занятиям</Link>
        </main>
      </>
    );
  return <LessonView key={lesson.id} lesson={lesson} />;
}

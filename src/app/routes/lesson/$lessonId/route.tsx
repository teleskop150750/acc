import { createFileRoute } from "@tanstack/react-router";
import { LessonPage } from "#src/pages/lesson";

export const Route = createFileRoute("/lesson/$lessonId")({
  component: LessonPage,
});

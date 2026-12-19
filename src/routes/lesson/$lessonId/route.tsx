import { createFileRoute } from "@tanstack/react-router";
import { LessonPage } from "../../../pages/lesson";

export const Route = createFileRoute("/lesson/$lessonId")({
  component: LessonRoute,
});

function LessonRoute() {
  const { lessonId } = Route.useParams();
  return <LessonPage lessonId={lessonId} />;
}

import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { Lesson } from "@/entities/lesson";
import type { Progress } from "@/entities/progress";

export function LessonCard({
  lesson,
  i,
  progress,
}: {
  lesson: Lesson;
  i: number;
  progress: Progress;
}) {
  return (
    <Link
      className={`lesson-card ${lesson.color}`}
      to="/lesson/$lessonId"
      params={{ lessonId: lesson.id }}
    >
      <div className="card-top">
        <span className="card-number">{String(i + 1).padStart(2, "0")}</span>
        <span className="card-icon">
          {i === 0
            ? "✳"
            : i === 1
              ? "☼"
              : i === 2
                ? "❋"
                : i === 3
                  ? "Aa"
                  : i === 4
                    ? "✎"
                    : i === 5
                      ? "◒"
                      : "●"}
        </span>
      </div>
      <span className="card-tag">{lesson.tag}</span>
      <h3>{lesson.title}</h3>
      <p>{lesson.description}</p>
      <div className="card-bottom">
        <span>
          {progress[lesson.id]?.completed
            ? "Завершено ✓"
            : progress[lesson.id]?.index
              ? `Продолжить · ${progress[lesson.id].index + 1} из ${lesson.steps.length}`
              : `${lesson.steps.length} заданий`}
        </span>
        <span className="card-arrow">
          <ArrowRight size={19} />
        </span>
      </div>
    </Link>
  );
}

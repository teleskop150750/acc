import styles from "./lesson-card.module.css";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { Lesson } from "#src/entities/lesson";
import type { Progress } from "#src/entities/progress";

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
      className={styles["lesson-card"]}
      data-color={lesson.color}
      to="/lesson/$lessonId"
      params={{ lessonId: lesson.id }}
    >
      <div className={styles["card-top"]}>
        <span className={styles["card-number"]}>{String(i + 1).padStart(2, "0")}</span>
        <span className={styles["card-icon"]}>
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
      <span className={styles["card-tag"]}>{lesson.tag}</span>
      <h3 className={styles["card-title"]}>{lesson.title}</h3>
      <p className={styles["card-description"]}>{lesson.description}</p>
      <div className={styles["card-bottom"]}>
        <span>
          {progress[lesson.id]?.completed
            ? "Завершено ✓"
            : progress[lesson.id]?.index
              ? `Продолжить · ${progress[lesson.id].index + 1} из ${lesson.steps.length}`
              : `${lesson.steps.length} заданий`}
        </span>
        <span className={styles["card-arrow"]}>
          <ArrowRight size={19} />
        </span>
      </div>
    </Link>
  );
}

import styles from "./exercise-shared.module.css";
import type { Lesson, Step } from "#src/entities/lesson";

export function SpeakExercise({ step, lesson }: { step: Step; lesson: Lesson }) {
  const date = new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
  const weekday = new Intl.DateTimeFormat("ru-RU", { weekday: "long" }).format(new Date());
  return (
    <div className={styles["word-panel"]}>
      <span className={styles["word-caption"]}>СКАЖИТЕ ВСЛУХ</span>
      <div className={styles["big-word"]}>
        {lesson.id === "today" && step.display === "Сегодня"
          ? date
          : lesson.id === "today" && step.display === "День недели"
            ? weekday
            : step.display}
      </div>
      <p className={styles["panel-note"]}>Можно повторить столько раз, сколько нужно.</p>
    </div>
  );
}

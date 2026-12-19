import { phrase } from "#src/shared/lib/audio";
import exerciseShared from "./exercise-shared.module.css";
import type { Lesson, Step } from "#src/entities/lesson";

export function SpeakExercise({
  step,
  lesson,
}: {
  step: Exclude<Step, { kind: "match" }>;
  lesson: Lesson;
}) {
  const date = new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
  const weekday = new Intl.DateTimeFormat("ru-RU", { weekday: "long" }).format(new Date());
  return (
    <div className={exerciseShared.wordPanel}>
      <span className={exerciseShared.wordCaption}>СКАЖИТЕ ВСЛУХ</span>
      <div className={exerciseShared.bigWord}>
        {lesson.id === "today" && step.display === "display.today"
          ? date
          : lesson.id === "today" && step.display === "display.weekday"
            ? weekday
            : phrase(step.display)}
      </div>
      <p className={exerciseShared.panelNote}>Можно повторить столько раз, сколько нужно.</p>
    </div>
  );
}

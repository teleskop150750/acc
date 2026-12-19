import shared from "./exercise-shared.module.css";
import styles from "./picture-exercise.module.css";
import type { Step } from "#src/entities/lesson";
import { Button } from "@ui-sdk/react/button";
import { play } from "#src/shared/lib/audio";
import { Volume2 } from "lucide-react";

const pictures: Record<string, string> = { Чашка: "☕", Дом: "🏠", Солнце: "☀️", Цветы: "🌷" };

export function PictureExercise({
  step,
  hint,
  answer,
}: {
  step: Step;
  hint: boolean;
  answer: (value: string) => void;
}) {
  return (
    <>
      <div className={styles["picture-prompt"]}>
        <Button className={shared["sound-button"]} onClick={() => play(step.display)}>
          <Volume2 size={23} /> Послушать слово
        </Button>
        <p className={styles["picture-description"]}>Найдите картинку</p>
      </div>
      <div className={`${shared["options"]} ${styles["pictures"]}`}>
        {step.options?.map((option) => (
          <Button
            key={option}
            aria-label={option}
            className={`${shared.option} ${styles["picture-option"]} ${hint && option === step.answer ? shared.hinted : ""}`}
            onClick={() => answer(option)}
          >
            <span className={styles["picture-icon"]} aria-hidden="true">
              {pictures[option]}
            </span>
            <small className={styles["picture-label"]}>{option}</small>
          </Button>
        ))}
      </div>
    </>
  );
}

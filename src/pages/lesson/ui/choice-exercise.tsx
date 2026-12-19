import shared from "./exercise-shared.module.css";
import styles from "./choice-exercise.module.css";
import type { Step } from "#src/entities/lesson";
import { Button } from "@ui-sdk/react/button";
import { play } from "#src/shared/lib/audio";
import { Volume2 } from "lucide-react";

export function ChoiceExercise({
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
      <div className={styles["sentence"]}>
        <span>{step.display}</span>
        <Button
          className={styles["icon-sound"]}
          onClick={() => play(step.display)}
          aria-label="Прослушать предложение"
        >
          <Volume2 size={23} />
        </Button>
      </div>
      <div className={shared["options"]}>
        {step.options?.map((option) => (
          <Button
            key={option}
            className={`${shared.option} ${hint && option === step.answer ? shared.hinted : ""}`}
            onClick={() => answer(option)}
          >
            {option}
          </Button>
        ))}
      </div>
    </>
  );
}

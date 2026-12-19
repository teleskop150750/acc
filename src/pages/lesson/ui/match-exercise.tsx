import shared from "./exercise-shared.module.css";
import styles from "./match-exercise.module.css";
import type { Step } from "#src/entities/lesson";
import { Button } from "@ui-sdk/react/button";
import { play } from "#src/shared/lib/audio";
import { useState } from "react";

export function MatchExercise({
  step,
  hint,
  answer,
}: {
  step: Step;
  hint: boolean;
  answer: (value: string) => void;
}) {
  const [selectedNumber, setSelectedNumber] = useState(false);
  return (
    <>
      <p className={styles["match-instruction"]}>
        {selectedNumber ? "Теперь выберите группу кружков" : "Сначала нажмите на цифру"}
      </p>
      <Button
        className={`${styles["number-button"]} ${selectedNumber ? styles["number-selected"] : ""}`}
        onClick={() => {
          setSelectedNumber(true);
          play("Теперь выберите кружки.");
        }}
      >
        {step.display}
      </Button>
      <div className={`${shared["options"]} ${styles["circle-options"]}`}>
        {step.options?.map((option) => (
          <Button
            key={option}
            disabled={!selectedNumber}
            aria-label={`${option} кружков`}
            className={`${shared.option} ${styles.circles} ${hint && option === step.answer ? shared.hinted : ""}`}
            onClick={() => answer(option)}
          >
            {Array.from({ length: Number(option) }, (_, i) => (
              <span className={styles["circle-dot"]} key={i} />
            ))}
          </Button>
        ))}
      </div>
    </>
  );
}

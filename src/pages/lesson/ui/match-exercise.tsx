import exerciseShared from "./exercise-shared.module.css";
import matchExercise from "./match-exercise.module.css";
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
      <p className={matchExercise.matchInstruction}>
        {selectedNumber ? "Теперь выберите группу кружков" : "Сначала нажмите на цифру"}
      </p>
      <Button
        className={`${matchExercise.numberButton} ${selectedNumber ? matchExercise["numberButton--selected"] : ""}`}
        onClick={() => {
          setSelectedNumber(true);
          play("instruction.choose_circles");
        }}
      >
        {step.display}
      </Button>
      <div className={`${exerciseShared.options} ${matchExercise.circleOptions}`}>
        {step.options?.map((option) => (
          <Button
            key={option}
            disabled={!selectedNumber}
            aria-label={`${option} кружков`}
            className={`${exerciseShared.option} ${matchExercise.circles} ${hint && option === step.answer ? exerciseShared["option--hinted"] : ""}`}
            onClick={() => answer(option)}
          >
            {Array.from({ length: Number(option) }, (_, i) => (
              <span className={matchExercise.circleDot} key={i} />
            ))}
          </Button>
        ))}
      </div>
    </>
  );
}

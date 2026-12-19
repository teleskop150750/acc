import type { Step } from "@/entities/lesson";
import { Button } from "@ui-sdk/react/button";
import { play } from "@/shared/lib/audio";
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
      <p className="match-instruction">
        {selectedNumber ? "Теперь выберите группу кружков" : "Сначала нажмите на цифру"}
      </p>
      <Button
        className={`number-button ${selectedNumber ? "number-selected" : ""}`}
        onClick={() => {
          setSelectedNumber(true);
          play("Теперь выберите кружки.");
        }}
      >
        {step.display}
      </Button>
      <div className="options circle-options">
        {step.options?.map((option) => (
          <Button
            key={option}
            disabled={!selectedNumber}
            aria-label={`${option} кружков`}
            className={`option circles ${hint && option === step.answer ? "hinted" : ""}`}
            onClick={() => answer(option)}
          >
            {Array.from({ length: Number(option) }, (_, i) => (
              <span key={i} />
            ))}
          </Button>
        ))}
      </div>
    </>
  );
}

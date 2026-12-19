import exerciseShared from "./exercise-shared.module.css";
import choiceExercise from "./choice-exercise.module.css";
import type { Step } from "#src/entities/lesson";
import { Button } from "@ui-sdk/react/button";
import { phrase, play } from "#src/shared/lib/audio";
import { Volume2Icon } from "lucide-react";

export function ChoiceExercise({
  step,
  hint,
  answer,
}: {
  step: Exclude<Step, { kind: "match" }>;
  hint: boolean;
  answer: (value: string) => void;
}) {
  return (
    <>
      <div className={choiceExercise.sentence}>
        <span>{phrase(step.display)}</span>
        <Button
          className={choiceExercise.iconSound}
          onClick={() => play(step.display)}
          aria-label="Прослушать предложение"
        >
          <Volume2Icon size={23} />
        </Button>
      </div>
      <div className={exerciseShared.options}>
        {step.options?.map((option) => (
          <Button
            key={option}
            className={`${exerciseShared.option} ${hint && option === step.answer ? exerciseShared["option--hinted"] : ""}`}
            onClick={() => answer(option)}
          >
            {phrase(option)}
          </Button>
        ))}
      </div>
    </>
  );
}

import type { Step } from "@/entities/lesson";
import { Button } from "@ui-sdk/react/button";
import { play } from "@/shared/lib/audio";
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
      <div className="sentence">
        <span>{step.display}</span>
        <Button
          className="icon-sound"
          onClick={() => play(step.display)}
          aria-label="Прослушать предложение"
        >
          <Volume2 size={23} />
        </Button>
      </div>
      <div className="options">
        {step.options?.map((option) => (
          <Button
            key={option}
            className={`option ${hint && option === step.answer ? "hinted" : ""}`}
            onClick={() => answer(option)}
          >
            {option}
          </Button>
        ))}
      </div>
    </>
  );
}

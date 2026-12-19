import exerciseShared from "./exercise-shared.module.css";
import pictureExercise from "./picture-exercise.module.css";
import type { Step } from "#src/entities/lesson";
import { Button } from "@ui-sdk/react/button";
import { phrase, play } from "#src/shared/lib/audio";
import { Volume2Icon } from "lucide-react";

const pictures: Record<string, string> = {
  "word.cup": "☕",
  "word.house": "🏠",
  "word.sun": "☀️",
  "word.flowers": "🌷",
};

export function PictureExercise({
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
      <div className={pictureExercise.picturePrompt}>
        <Button className={exerciseShared.soundButton} onClick={() => play(step.display)}>
          <Volume2Icon size={23} /> Послушать слово
        </Button>
        <p className={pictureExercise.pictureDescription}>Найдите картинку</p>
      </div>
      <div className={`${exerciseShared.options} ${pictureExercise.pictures}`}>
        {step.options?.map((option) => (
          <Button
            key={option}
            aria-label={phrase(option)}
            className={`${exerciseShared.option} ${pictureExercise.pictureOption} ${hint && option === step.answer ? exerciseShared["option--hinted"] : ""}`}
            onClick={() => answer(option)}
          >
            <span className={pictureExercise.pictureIcon} aria-hidden="true">
              {pictures[option]}
            </span>
            <small className={pictureExercise.pictureLabel}>{phrase(option)}</small>
          </Button>
        ))}
      </div>
    </>
  );
}

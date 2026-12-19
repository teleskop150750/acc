import exerciseShared from "./exercise-shared.module.css";
import pictureExercise from "./picture-exercise.module.css";
import type { Step } from "#src/entities/lesson";
import { Button } from "@ui-sdk/react/button";
import { play } from "#src/shared/lib/audio";
import { Volume2Icon } from "lucide-react";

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
            aria-label={option}
            className={`${exerciseShared.option} ${pictureExercise.pictureOption} ${hint && option === step.answer ? exerciseShared["option--hinted"] : ""}`}
            onClick={() => answer(option)}
          >
            <span className={pictureExercise.pictureIcon} aria-hidden="true">
              {pictures[option]}
            </span>
            <small className={pictureExercise.pictureLabel}>{option}</small>
          </Button>
        ))}
      </div>
    </>
  );
}

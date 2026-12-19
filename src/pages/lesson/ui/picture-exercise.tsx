import type { Step } from "@/entities/lesson";
import { Button } from "@ui-sdk/react/button";
import { play } from "@/shared/lib/audio";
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
      <div className="picture-prompt">
        <Button className="sound-button" onClick={() => play(step.display)}>
          <Volume2 size={23} /> Послушать слово
        </Button>
        <p>Найдите картинку</p>
      </div>
      <div className="options pictures">
        {step.options?.map((option) => (
          <Button
            key={option}
            aria-label={option}
            className={`option picture-option ${hint && option === step.answer ? "hinted" : ""}`}
            onClick={() => answer(option)}
          >
            <span aria-hidden="true">{pictures[option]}</span>
            <small>{option}</small>
          </Button>
        ))}
      </div>
    </>
  );
}

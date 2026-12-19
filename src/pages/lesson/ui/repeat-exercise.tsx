import type { Step } from "@/entities/lesson";
import { Button } from "@ui-sdk/react/button";
import { play } from "@/shared/lib/audio";
import { Volume2 } from "lucide-react";

export function RepeatExercise({ step }: { step: Step }) {
  return (
    <div className="word-panel">
      <span className="word-caption">ПОСЛУШАЙТЕ И ПОВТОРИТЕ</span>
      <div className="big-word">{step.display}</div>
      <Button className="sound-button" onClick={() => play(step.display)}>
        <Volume2 size={23} /> Послушать слово
      </Button>
    </div>
  );
}

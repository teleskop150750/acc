import exerciseShared from "./exercise-shared.module.css";
import type { Step } from "#src/entities/lesson";
import { Button } from "@ui-sdk/react/button";
import { phrase, play } from "#src/shared/lib/audio";
import { Volume2Icon } from "lucide-react";

export function RepeatExercise({ step }: { step: Exclude<Step, { kind: "match" }> }) {
  return (
    <div className={exerciseShared.wordPanel}>
      <span className={exerciseShared.wordCaption}>ПОСЛУШАЙТЕ И ПОВТОРИТЕ</span>
      <div className={exerciseShared.bigWord}>{phrase(step.display)}</div>
      <Button className={exerciseShared.soundButton} onClick={() => play(step.display)}>
        <Volume2Icon size={23} /> Послушать слово
      </Button>
    </div>
  );
}

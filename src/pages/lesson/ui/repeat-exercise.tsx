import styles from "./exercise-shared.module.css";
import type { Step } from "#src/entities/lesson";
import { Button } from "@ui-sdk/react/button";
import { play } from "#src/shared/lib/audio";
import { Volume2 } from "lucide-react";

export function RepeatExercise({ step }: { step: Step }) {
  return (
    <div className={styles["word-panel"]}>
      <span className={styles["word-caption"]}>ПОСЛУШАЙТЕ И ПОВТОРИТЕ</span>
      <div className={styles["big-word"]}>{step.display}</div>
      <Button className={styles["sound-button"]} onClick={() => play(step.display)}>
        <Volume2 size={23} /> Послушать слово
      </Button>
    </div>
  );
}

import { MatchExercise } from "./match-exercise";
import { PictureExercise } from "./picture-exercise";
import { ChoiceExercise } from "./choice-exercise";
import { SpeakExercise } from "./speak-exercise";
import { RepeatExercise } from "./repeat-exercise";
import { useEffect, useState } from "react";
import { Button } from "@ui-sdk/react/button";
import { Check, ChevronRight, CircleHelp, Pause, Volume2 } from "lucide-react";
import { play } from "@/shared/lib/audio";
import type { Lesson, Step } from "@/entities/lesson";

export function ExerciseStep({
  step,
  lesson,
  onNext,
  last,
}: {
  step: Step;
  lesson: Lesson;
  onNext: () => void;
  last: boolean;
}) {
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const [hint, setHint] = useState(false);
  const isQuiz = ["choice", "picture", "match"].includes(step.kind);
  useEffect(() => {
    play(
      step.instruction,
      step.kind === "repeat" || step.kind === "picture" ? () => play(step.display) : undefined,
    );
  }, [step]);
  function answer(value: string) {
    if (feedback === "correct") return;
    const correct = value === step.answer;
    setFeedback(correct ? "correct" : "wrong");
    play(correct ? "Верно! Отлично." : "Попробуйте ещё раз.");
  }
  function showHint() {
    setHint(true);
    play("Подсказка: выберите правильный ответ.");
  }
  return (
    <section className="exercise-card">
      <div className="instruction-row">
        <span className="step-label">
          {step.kind === "repeat"
            ? "ПОВТОРЯЕМ ВМЕСТЕ"
            : isQuiz
              ? "ПОПРОБУЙТЕ ВЫБРАТЬ"
              : "ГОВОРИМ ВМЕСТЕ"}
        </span>
        <Button className="listen-small" onClick={() => play(step.instruction)}>
          <Volume2 size={19} /> Инструкция
        </Button>
      </div>
      <h1 className="instruction">{step.instruction}</h1>
      {step.kind === "repeat" && <RepeatExercise step={step} />}
      {step.kind === "speak" && <SpeakExercise step={step} lesson={lesson} />}
      {step.kind === "choice" && <ChoiceExercise step={step} hint={hint} answer={answer} />}
      {step.kind === "picture" && <PictureExercise step={step} hint={hint} answer={answer} />}
      {step.kind === "match" && <MatchExercise step={step} hint={hint} answer={answer} />}
      {isQuiz && (
        <div className="feedback-area" aria-live="polite">
          {feedback === "correct" ? (
            <p className="feedback correct">
              <Check size={20} /> Верно! Отлично.
            </p>
          ) : feedback === "wrong" ? (
            <p className="feedback wrong">Ничего страшного, попробуйте ещё раз.</p>
          ) : (
            <span />
          )}
          {feedback !== "correct" && (
            <Button className="hint-button" onClick={showHint}>
              <CircleHelp size={19} /> Подсказка
            </Button>
          )}
        </div>
      )}
      <div className="exercise-actions">
        <span className="action-help">
          <Pause size={17} /> Можно сделать паузу
        </span>
        <Button className="primary-button" onClick={onNext}>
          {last ? "Завершить" : feedback === "correct" || !isQuiz ? "Далее" : "Пропустить"}{" "}
          <ChevronRight size={22} />
        </Button>
      </div>
    </section>
  );
}

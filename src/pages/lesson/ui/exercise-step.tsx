import { useEffect, useState, type ReactNode } from "react";
import { Button } from "@ui-sdk/react/button";
import { CheckIcon, ChevronRightIcon, CircleHelpIcon, PauseIcon, Volume2Icon } from "lucide-react";
import { phrase, play, type PhraseKey } from "#src/shared/lib/audio";
import type { Lesson, Step } from "#src/entities/lesson";
import exerciseStep from "./exercise-step.module.css";
import { MatchExercise } from "./match-exercise";
import { PictureExercise } from "./picture-exercise";
import { ChoiceExercise } from "./choice-exercise";
import { SpeakExercise } from "./speak-exercise";
import { RepeatExercise } from "./repeat-exercise";

type FeedbackState = "correct" | "wrong" | null;

function Header({ children }: { children: ReactNode }) {
  return <div className={exerciseStep.header}>{children}</div>;
}

function StepLabel({ children }: { children: ReactNode }) {
  return <span className={exerciseStep.stepLabel}>{children}</span>;
}

function ListenButton({ instruction }: { instruction: PhraseKey }) {
  return (
    <Button className={exerciseStep.listenButton} onClick={() => play(instruction)}>
      <Volume2Icon size={19} /> Инструкция
    </Button>
  );
}

function Instruction({ children }: { children: ReactNode }) {
  return <h1 className={exerciseStep.instruction}>{children}</h1>;
}

function Feedback({ state, onShowHint }: { state: FeedbackState; onShowHint: () => void }) {
  return (
    <div className={exerciseStep.feedback} aria-live="polite">
      {state === "correct" ? (
        <p
          className={`${exerciseStep.feedbackMessage} ${exerciseStep["feedbackMessage--correct"]}`}
        >
          <CheckIcon size={20} /> {phrase("feedback.correct")}
        </p>
      ) : state === "wrong" ? (
        <p className={`${exerciseStep.feedbackMessage} ${exerciseStep["feedbackMessage--wrong"]}`}>
          Ничего страшного, попробуйте ещё раз.
        </p>
      ) : (
        <span />
      )}
      {state !== "correct" && (
        <Button className={exerciseStep.hintButton} onClick={onShowHint}>
          <CircleHelpIcon size={19} /> Подсказка
        </Button>
      )}
    </div>
  );
}

function Actions({
  onNext,
  last,
  feedback,
  isQuiz,
}: {
  onNext: () => void;
  last: boolean;
  feedback: FeedbackState;
  isQuiz: boolean;
}) {
  return (
    <div className={exerciseStep.actions}>
      <span className={exerciseStep.actionHelp}>
        <PauseIcon size={17} /> Можно сделать паузу
      </span>
      <Button className={exerciseStep.nextButton} onClick={onNext}>
        {last ? "Завершить" : feedback === "correct" || !isQuiz ? "Далее" : "Пропустить"}{" "}
        <ChevronRightIcon size={22} />
      </Button>
    </div>
  );
}

function ExerciseStepRoot({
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
  const [feedback, setFeedback] = useState<FeedbackState>(null);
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
    play(correct ? "feedback.correct" : "feedback.try_again");
  }

  function showHint() {
    setHint(true);
    play("feedback.hint");
  }

  return (
    <section className={exerciseStep.root}>
      <ExerciseStep.Header>
        <ExerciseStep.StepLabel>
          {step.kind === "repeat"
            ? "ПОВТОРЯЕМ ВМЕСТЕ"
            : isQuiz
              ? "ПОПРОБУЙТЕ ВЫБРАТЬ"
              : "ГОВОРИМ ВМЕСТЕ"}
        </ExerciseStep.StepLabel>
        <ExerciseStep.ListenButton instruction={step.instruction} />
      </ExerciseStep.Header>
      <ExerciseStep.Instruction>{phrase(step.instruction)}</ExerciseStep.Instruction>
      {step.kind === "repeat" && <RepeatExercise step={step} />}
      {step.kind === "speak" && <SpeakExercise step={step} lesson={lesson} />}
      {step.kind === "choice" && <ChoiceExercise step={step} hint={hint} answer={answer} />}
      {step.kind === "picture" && <PictureExercise step={step} hint={hint} answer={answer} />}
      {step.kind === "match" && <MatchExercise step={step} hint={hint} answer={answer} />}
      {isQuiz && <ExerciseStep.Feedback state={feedback} onShowHint={showHint} />}
      <ExerciseStep.Actions onNext={onNext} last={last} feedback={feedback} isQuiz={isQuiz} />
    </section>
  );
}

export const ExerciseStep = {
  Root: ExerciseStepRoot,
  Header,
  StepLabel,
  ListenButton,
  Instruction,
  Feedback,
  Actions,
};

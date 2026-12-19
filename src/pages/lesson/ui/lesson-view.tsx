import lessonView from "./lesson-view.module.css";
import layout from "#src/shared/ui/layout/layout.module.css";
import { LessonFinish } from "./lesson-finish";
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@ui-sdk/react/button";
import { ArrowLeftIcon, HeartIcon, XIcon } from "lucide-react";
import { Header } from "#src/shared/ui/site-header";
import { playSequence, stopPlaying, type PhraseKey } from "#src/shared/lib/audio";
import type { Lesson, Step } from "#src/entities/lesson";
import { readProgress, saveProgress } from "#src/entities/progress";
import { ExerciseStep } from "./exercise-step";

export function LessonView({ lesson }: { lesson: Lesson }) {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(readProgress);
  const saved = progress[lesson.id];
  const [position, setPosition] = useState(() => {
    const exerciseIndex =
      saved && !saved.completed
        ? lesson.exercises.findIndex((item) => item.id === saved.exerciseId)
        : 0;
    const exercise = lesson.exercises[Math.max(exerciseIndex, 0)];
    const stepIndex =
      saved && !saved.completed ? exercise.steps.findIndex((item) => item.id === saved.stepId) : 0;
    return { exerciseIndex: Math.max(exerciseIndex, 0), stepIndex: Math.max(stepIndex, 0) };
  });
  const [finished, setFinished] = useState(false);
  const exercise = lesson.exercises[position.exerciseIndex];
  const stage = exercise.steps[position.stepIndex];
  const step = { ...stage, kind: exercise.kind, instruction: exercise.instruction } as Step;
  const last =
    position.exerciseIndex === lesson.exercises.length - 1 &&
    position.stepIndex === exercise.steps.length - 1;
  const totalSteps = lesson.exercises.reduce((total, item) => total + item.steps.length, 0);
  const currentStep =
    lesson.exercises
      .slice(0, position.exerciseIndex)
      .reduce((total, item) => total + item.steps.length, 0) +
    position.stepIndex +
    1;
  const previousExercise = useRef<string | undefined>(undefined);

  function record(exerciseIndex: number, stepIndex: number, completed: boolean) {
    const selected = lesson.exercises[exerciseIndex];
    const next = {
      ...progress,
      [lesson.id]: {
        version: 2 as const,
        exerciseId: selected.id,
        stepId: selected.steps[stepIndex].id,
        completed,
      },
    };
    setProgress(next);
    saveProgress(next);
  }
  function next() {
    stopPlaying();
    if (last) {
      record(0, 0, true);
      setFinished(true);
    } else {
      const nextPosition =
        position.stepIndex + 1 < exercise.steps.length
          ? { exerciseIndex: position.exerciseIndex, stepIndex: position.stepIndex + 1 }
          : { exerciseIndex: position.exerciseIndex + 1, stepIndex: 0 };
      record(nextPosition.exerciseIndex, nextPosition.stepIndex, false);
      setPosition(nextPosition);
    }
  }
  function restart() {
    record(0, 0, false);
    setPosition({ exerciseIndex: 0, stepIndex: 0 });
    setFinished(false);
  }
  useEffect(() => {
    if (finished) {
      previousExercise.current = undefined;
      return;
    }
    const timer = window.setTimeout(() => {
      const keys: PhraseKey[] = [];
      if (previousExercise.current === undefined) keys.push(lesson.titleAudio);
      if (previousExercise.current !== exercise.id) keys.push(exercise.instruction);
      if (exercise.autoPlayStep && exercise.kind !== "match") keys.push(stage.display as PhraseKey);
      previousExercise.current = exercise.id;
      playSequence(keys);
    }, 0);
    return () => {
      window.clearTimeout(timer);
      stopPlaying();
    };
  }, [finished, exercise, stage, lesson.titleAudio]);

  return (
    <>
      <Header />
      <main className={`${lessonView.root} ${layout.wrap}`}>
        <div className={lessonView.exerciseTop}>
          <Link to="/" className={lessonView.backLink}>
            <ArrowLeftIcon size={20} /> Все занятия
          </Link>
          <span className={lessonView.exerciseCategory}>{lesson.title}</span>
          <Button
            className={lessonView.closeButton}
            onClick={() => navigate({ to: "/" })}
            aria-label="Выйти из занятия"
          >
            <XIcon size={21} />
          </Button>
        </div>
        {finished ? (
          <LessonFinish restart={restart} />
        ) : (
          <>
            <div className={lessonView.progressMeta}>
              <span>
                Задание {position.exerciseIndex + 1}{" "}
                <span className={lessonView.muted}>из {lesson.exercises.length}</span> · Этап{" "}
                {position.stepIndex + 1}{" "}
                <span className={lessonView.muted}>из {exercise.steps.length}</span>
              </span>
              <span className={lessonView.progressHint}>Не торопитесь</span>
            </div>
            <div className={lessonView.progressTrack}>
              <span
                className={lessonView.progressFill}
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
              />
            </div>
            <ExerciseStep.Root
              key={`${lesson.id}-${exercise.id}-${stage.id}`}
              lesson={lesson}
              step={step}
              onNext={next}
              last={last}
            />
            <p className={lessonView.bottomNote}>
              <HeartIcon size={16} /> Отдыхайте, когда нужно. Можно вернуться позже.
            </p>
          </>
        )}
      </main>
    </>
  );
}

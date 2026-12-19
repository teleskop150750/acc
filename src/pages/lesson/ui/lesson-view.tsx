import styles from "./lesson-view.module.css";
import layout from "#src/shared/ui/layout/layout.module.css";
import { LessonFinish } from "./lesson-finish";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@ui-sdk/react/button";
import { ArrowLeft, Heart, X } from "lucide-react";
import { Header } from "#src/shared/ui/site-header";
import { stopPlaying } from "#src/shared/lib/audio";
import type { Lesson } from "#src/entities/lesson";
import { readProgress, saveProgress } from "#src/entities/progress";
import { ExerciseStep } from "./exercise-step";

export function LessonView({ lesson }: { lesson: Lesson }) {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(readProgress);
  const saved = progress[lesson.id];
  const [index, setIndex] = useState(() =>
    saved?.completed ? 0 : Math.min(saved?.index || 0, lesson.steps.length - 1),
  );
  const [finished, setFinished] = useState(false);
  const step = lesson.steps[index];
  function record(nextIndex: number, completed: boolean) {
    const next = { ...progress, [lesson.id]: { index: nextIndex, completed } };
    setProgress(next);
    saveProgress(next);
  }
  function next() {
    stopPlaying();
    if (index + 1 >= lesson.steps.length) {
      record(0, true);
      setFinished(true);
    } else {
      record(index + 1, false);
      setIndex(index + 1);
    }
  }
  function restart() {
    record(0, false);
    setIndex(0);
    setFinished(false);
  }
  useEffect(
    () => () => {
      stopPlaying();
    },
    [],
  );
  return (
    <>
      <Header />
      <main className={`${styles["exercise"]} ${layout["wrap"]}`}>
        <div className={styles["exercise-top"]}>
          <Link to="/" className={styles["back-link"]}>
            <ArrowLeft size={20} /> Все занятия
          </Link>
          <span className={styles["exercise-category"]}>{lesson.title}</span>
          <Button
            className={styles["close-button"]}
            onClick={() => navigate({ to: "/" })}
            aria-label="Выйти из занятия"
          >
            <X size={21} />
          </Button>
        </div>
        {finished ? (
          <LessonFinish restart={restart} />
        ) : (
          <>
            <div className={styles["progress-meta"]}>
              <span>
                Задание {index + 1}{" "}
                <span className={styles["muted"]}>из {lesson.steps.length}</span>
              </span>
              <span className={styles["progress-hint"]}>Не торопитесь</span>
            </div>
            <div className={styles["progress-track"]}>
              <span
                className={styles["progress-fill"]}
                style={{ width: `${((index + 1) / lesson.steps.length) * 100}%` }}
              />
            </div>
            <ExerciseStep
              key={`${lesson.id}-${index}`}
              lesson={lesson}
              step={step}
              onNext={next}
              last={index === lesson.steps.length - 1}
            />
            <p className={styles["bottom-note"]}>
              <Heart size={16} /> Отдыхайте, когда нужно. Можно вернуться позже.
            </p>
          </>
        )}
      </main>
    </>
  );
}

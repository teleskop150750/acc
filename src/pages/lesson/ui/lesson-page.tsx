import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "@tanstack/react-router";
import { Button } from "@ui-sdk/react/button";
import {
  ArrowLeft,
  Heart,
  House,
  RotateCcw,
  X,
} from "lucide-react";
import { Header } from "@/shared/ui/site-header";
import { stopPlaying } from "@/shared/lib/audio";
import { lessons, type Lesson } from "@/entities/lesson";
import { readProgress, saveProgress } from "@/entities/progress";
import { ExerciseStep } from "./exercise-step";

export function LessonPage() {
  const { lessonId } = useParams({ from: "/lesson/$lessonId" });
  const lesson = lessons.find((item) => item.id === lessonId);
  if (!lesson)
    return (
      <>
        <Header />
        <main className="wrap not-found">
          <h1>Занятие не найдено</h1>
          <Link to="/">Вернуться к занятиям</Link>
        </main>
      </>
    );
  return <LessonView key={lesson.id} lesson={lesson} />;
}

function LessonView({ lesson }: { lesson: Lesson }) {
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
      <main className="exercise wrap">
        <div className="exercise-top">
          <Link to="/" className="back-link">
            <ArrowLeft size={20} /> Все занятия
          </Link>
          <span className="exercise-category">{lesson.title}</span>
          <Button
            className="close-button"
            onClick={() => navigate({ to: "/" })}
            aria-label="Выйти из занятия"
          >
            <X size={21} />
          </Button>
        </div>
        {finished ? (
          <section className="finish-card">
            <span className="finish-icon">
              <Heart size={40} fill="currentColor" />
            </span>
            <span className="overline">ЗАНЯТИЕ ЗАВЕРШЕНО</span>
            <h1>Вы молодцы!</h1>
            <p>Вы прошли все задания. Можно отдохнуть или позаниматься ещё немного.</p>
            <div className="finish-actions">
              <Link className="primary-button" to="/">
                <House size={20} /> К занятиям
              </Link>
              <Button className="secondary-button" onClick={restart}>
                <RotateCcw size={19} /> Начать заново
              </Button>
            </div>
          </section>
        ) : (
          <>
            <div className="progress-meta">
              <span>
                Задание {index + 1} <span className="muted">из {lesson.steps.length}</span>
              </span>
              <span>Не торопитесь</span>
            </div>
            <div className="progress-track">
              <span style={{ width: `${((index + 1) / lesson.steps.length) * 100}%` }} />
            </div>
            <ExerciseStep
              key={`${lesson.id}-${index}`}
              lesson={lesson}
              step={step}
              onNext={next}
              last={index === lesson.steps.length - 1}
            />
            <p className="bottom-note">
              <Heart size={16} /> Отдыхайте, когда нужно. Можно вернуться позже.
            </p>
          </>
        )}
      </main>
    </>
  );
}

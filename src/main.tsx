import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  createRootRoute,
  createRoute,
  createRouter,
  Link,
  Outlet,
  RouterProvider,
  useNavigate,
  useParams,
} from "@tanstack/react-router";
import { Button } from "@ui-sdk/react/button";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  CircleHelp,
  Heart,
  House,
  Pause,
  RotateCcw,
  Volume2,
  X,
} from "lucide-react";
import lessonsData from "./lessons.json";
import audioFiles from "./audio.json";
import "./style.css";

type Step = {
  kind: string;
  instruction: string;
  display: string;
  options?: string[];
  answer?: string;
};
type Lesson = {
  id: string;
  title: string;
  description: string;
  tag: string;
  color: string;
  steps: Step[];
};
type Progress = Record<string, { index: number; completed: boolean }>;
const lessons: Lesson[] = lessonsData;
const sounds: Record<string, string> = audioFiles;
let playing: HTMLAudioElement | undefined;
function play(text: string, onEnded?: () => void) {
  playing?.pause();
  if (!sounds[text]) return;
  playing = new Audio(`${import.meta.env.BASE_URL}audio/${sounds[text]}`);
  if (onEnded) playing.onended = onEnded;
  playing.play().catch(() => {});
}
function readProgress(): Progress {
  try {
    return JSON.parse(localStorage.getItem("ryadom-progress") || "{}");
  } catch {
    return {};
  }
}
function saveProgress(progress: Progress) {
  try {
    localStorage.setItem("ryadom-progress", JSON.stringify(progress));
  } catch {
    /* Хранилище может быть недоступно. */
  }
}
function App() {
  return (
    <>
      <Outlet />
    </>
  );
}
const rootRoute = createRootRoute({ component: App });
const indexRoute = createRoute({ getParentRoute: () => rootRoute, path: "/", component: Home });
const lessonRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/lesson/$lessonId",
  component: LessonPage,
});
const router = createRouter({ routeTree: rootRoute.addChildren([indexRoute, lessonRoute]) });
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Рядом — к занятиям">
      <span className="logo-mark">
        <Heart size={20} fill="currentColor" />
      </span>
      <span>
        рядом<span className="logo-dot">.</span>
      </span>
    </Link>
  );
}
function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <Logo />
        <span className="header-note">
          Занимаемся вместе, в своём темпе <Heart size={15} />
        </span>
      </div>
    </header>
  );
}
function Home() {
  const [progress] = useState(readProgress);
  return (
    <>
      <Header />
      <main className="home wrap">
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="eyebrow-dot" /> НЕБОЛЬШИЕ ШАГИ КАЖДЫЙ ДЕНЬ
            </span>
            <h1>
              Слова возвращаются
              <br />
              <em>с теплом и заботой.</em>
            </h1>
            <p>
              Спокойные занятия для речи, которые можно проходить вместе с близкими. Без спешки, в
              удобном темпе.
            </p>
            <a className="hero-link" href="#lessons">
              Выбрать занятие <ArrowRight size={19} />
            </a>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-circle">
              <div className="art-card">
                <span className="art-sun">✳</span>
                <span className="art-word">слово</span>
                <span className="art-lines" />
                <span className="art-lines short" />
              </div>
              <span className="art-heart">
                <Heart fill="currentColor" size={27} />
              </span>
              <span className="art-spark">✦</span>
            </div>
          </div>
        </section>
        <section id="lessons" className="lessons-section">
          <div className="section-heading">
            <div>
              <span className="overline">ВАШИ ЗАНЯТИЯ</span>
              <h2>С чего начнём?</h2>
              <p>Выберите то, что хочется попробовать сегодня.</p>
            </div>
            <span className="count-label">{lessons.length} занятий</span>
          </div>
          <div className="lesson-grid">
            {lessons.map((lesson, i) => (
              <Link
                className={`lesson-card ${lesson.color}`}
                key={lesson.id}
                to="/lesson/$lessonId"
                params={{ lessonId: lesson.id }}
              >
                <div className="card-top">
                  <span className="card-number">{String(i + 1).padStart(2, "0")}</span>
                  <span className="card-icon">
                    {i === 0
                      ? "✳"
                      : i === 1
                        ? "☼"
                        : i === 2
                          ? "❋"
                          : i === 3
                            ? "Aa"
                            : i === 4
                              ? "✎"
                              : i === 5
                                ? "◒"
                                : "●"}
                  </span>
                </div>
                <span className="card-tag">{lesson.tag}</span>
                <h3>{lesson.title}</h3>
                <p>{lesson.description}</p>
                <div className="card-bottom">
                  <span>
                    {progress[lesson.id]?.completed
                      ? "Завершено ✓"
                      : progress[lesson.id]?.index
                        ? `Продолжить · ${progress[lesson.id].index + 1} из ${lesson.steps.length}`
                        : `${lesson.steps.length} заданий`}
                  </span>
                  <span className="card-arrow">
                    <ArrowRight size={19} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
        <section className="care-note">
          <span className="care-icon">
            <Heart size={23} />
          </span>
          <div>
            <h3>Самое главное — быть рядом</h3>
            <p>
              Дайте время на ответ, помогайте с подсказками и делайте перерывы, когда захочется.
              Занятия дополняют рекомендации логопеда.
            </p>
          </div>
        </section>
      </main>
      <footer className="footer wrap">
        С заботой о каждом слове <span>✳</span>
      </footer>
    </>
  );
}
function LessonPage() {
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
    playing?.pause();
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
      playing?.pause();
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
const pictures: Record<string, string> = { Чашка: "☕", Дом: "🏠", Солнце: "☀️", Цветы: "🌷" };
function ExerciseStep({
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
  const [selectedNumber, setSelectedNumber] = useState(false);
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
  const date = new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
  const weekday = new Intl.DateTimeFormat("ru-RU", { weekday: "long" }).format(new Date());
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
      {step.kind === "repeat" && (
        <div className="word-panel">
          <span className="word-caption">ПОСЛУШАЙТЕ И ПОВТОРИТЕ</span>
          <div className="big-word">{step.display}</div>
          <Button className="sound-button" onClick={() => play(step.display)}>
            <Volume2 size={23} /> Послушать слово
          </Button>
        </div>
      )}
      {step.kind === "speak" && (
        <div className="word-panel">
          <span className="word-caption">СКАЖИТЕ ВСЛУХ</span>
          <div className="big-word">
            {lesson.id === "today" && step.display === "Сегодня"
              ? date
              : lesson.id === "today" && step.display === "День недели"
                ? weekday
                : step.display}
          </div>
          <p className="panel-note">Можно повторить столько раз, сколько нужно.</p>
        </div>
      )}
      {step.kind === "choice" && (
        <>
          <div className="sentence">
            <span>{step.display}</span>
            <Button
              className="icon-sound"
              onClick={() => play(step.display)}
              aria-label="Прослушать предложение"
            >
              <Volume2 size={23} />
            </Button>
          </div>
          <div className="options">
            {step.options?.map((option) => (
              <Button
                key={option}
                className={`option ${hint && option === step.answer ? "hinted" : ""}`}
                onClick={() => answer(option)}
              >
                {option}
              </Button>
            ))}
          </div>
        </>
      )}
      {step.kind === "picture" && (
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
      )}
      {step.kind === "match" && (
        <>
          <p className="match-instruction">
            {selectedNumber ? "Теперь выберите группу кружков" : "Сначала нажмите на цифру"}
          </p>
          <Button
            className={`number-button ${selectedNumber ? "number-selected" : ""}`}
            onClick={() => {
              setSelectedNumber(true);
              play("Теперь выберите кружки.");
            }}
          >
            {step.display}
          </Button>
          <div className="options circle-options">
            {step.options?.map((option) => (
              <Button
                key={option}
                disabled={!selectedNumber}
                aria-label={`${option} кружков`}
                className={`option circles ${hint && option === step.answer ? "hinted" : ""}`}
                onClick={() => answer(option)}
              >
                {Array.from({ length: Number(option) }, (_, i) => (
                  <span key={i} />
                ))}
              </Button>
            ))}
          </div>
        </>
      )}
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
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);

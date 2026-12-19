import { useEffect, useState } from "react";
import { Button } from "@ui-sdk/react/button";
import { Check, ChevronRight, CircleHelp, Pause, Volume2 } from "lucide-react";
import { play } from "@/shared/lib/audio";
import type { Lesson, Step } from "@/entities/lesson";

const pictures: Record<string, string> = { Чашка: "☕", Дом: "🏠", Солнце: "☀️", Цветы: "🌷" };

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

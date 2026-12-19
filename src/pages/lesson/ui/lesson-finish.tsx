import { Link } from "@tanstack/react-router";
import { Button } from "@ui-sdk/react/button";
import { HeartIcon, HouseIcon, RotateCcwIcon } from "lucide-react";
import lessonFinish from "./lesson-finish.module.css";

export function LessonFinish({ restart }: { restart: () => void }) {
  return (
    <section className={lessonFinish.root}>
      <span className={lessonFinish.icon}>
        <HeartIcon size={40} fill="currentColor" />
      </span>
      <span className={lessonFinish.overline}>ЗАНЯТИЕ ЗАВЕРШЕНО</span>
      <h1 className={lessonFinish.title}>Вы молодцы!</h1>
      <p className={lessonFinish.description}>
        Вы прошли все задания. Можно отдохнуть или позаниматься ещё немного.
      </p>
      <div className={lessonFinish.actions}>
        <Link className={`${lessonFinish.button} ${lessonFinish["button--primary"]}`} to="/">
          <HouseIcon size={20} /> К занятиям
        </Link>
        <Button
          className={`${lessonFinish.button} ${lessonFinish["button--secondary"]}`}
          onClick={restart}
        >
          <RotateCcwIcon size={19} /> Начать заново
        </Button>
      </div>
    </section>
  );
}

import { Link } from "@tanstack/react-router";
import { Button } from "@ui-sdk/react/button";
import { Heart, House, RotateCcw } from "lucide-react";
import styles from "./lesson-finish.module.css";

export function LessonFinish({ restart }: { restart: () => void }) {
  return (
    <section className={styles.card}>
      <span className={styles.icon}>
        <Heart size={40} fill="currentColor" />
      </span>
      <span className={styles.overline}>ЗАНЯТИЕ ЗАВЕРШЕНО</span>
      <h1 className={styles.title}>Вы молодцы!</h1>
      <p className={styles.description}>
        Вы прошли все задания. Можно отдохнуть или позаниматься ещё немного.
      </p>
      <div className={styles.actions}>
        <Link className={`${styles.button} ${styles.primary}`} to="/">
          <House size={20} /> К занятиям
        </Link>
        <Button className={`${styles.button} ${styles.secondary}`} onClick={restart}>
          <RotateCcw size={19} /> Начать заново
        </Button>
      </div>
    </section>
  );
}

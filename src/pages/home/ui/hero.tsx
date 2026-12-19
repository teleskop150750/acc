import styles from "./hero.module.css";
import { ArrowRight, Heart } from "lucide-react";

export function Hero() {
  return (
    <section className={styles["hero"]}>
      <div className={styles["hero-copy"]}>
        <span className={styles["eyebrow"]}>
          <span className={styles["eyebrow-dot"]} /> НЕБОЛЬШИЕ ШАГИ КАЖДЫЙ ДЕНЬ
        </span>
        <h1 className={styles["hero-title"]}>
          Слова возвращаются
          <br />
          <em className={styles["hero-emphasis"]}>с теплом и заботой.</em>
        </h1>
        <p className={styles["hero-description"]}>
          Спокойные занятия для речи, которые можно проходить вместе с близкими. Без спешки, в
          удобном темпе.
        </p>
        <a className={styles["hero-link"]} href="#lessons">
          Выбрать занятие <ArrowRight size={19} />
        </a>
      </div>
      <div className={styles["hero-art"]} aria-hidden="true">
        <div className={styles["art-circle"]}>
          <div className={styles["art-card"]}>
            <span className={styles["art-sun"]}>✳</span>
            <span className={styles["art-word"]}>слово</span>
            <span className={styles["art-lines"]} />
            <span className={`${styles["art-lines"]} ${styles["short"]}`} />
          </div>
          <span className={styles["art-heart"]}>
            <Heart className={styles["art-heart-icon"]} fill="currentColor" size={27} />
          </span>
          <span className={styles["art-spark"]}>✦</span>
        </div>
      </div>
    </section>
  );
}

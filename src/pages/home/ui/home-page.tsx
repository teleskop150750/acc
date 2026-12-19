import styles from "./home-page.module.css";
import layout from "#src/shared/ui/layout/layout.module.css";
import { LessonCard } from "./lesson-card";
import { useState } from "react";
import { Hero } from "./hero";
import { CareNote } from "./care-note";
import { Header } from "#src/shared/ui/site-header";
import { lessons } from "#src/entities/lesson";
import { readProgress } from "#src/entities/progress";

export function HomePage() {
  const [progress] = useState(readProgress);
  return (
    <>
      <Header />
      <main className={layout["wrap"]}>
        <Hero />
        <section id="lessons" className={styles["lessons-section"]}>
          <div className={styles["section-heading"]}>
            <div>
              <span className={styles["overline"]}>ВАШИ ЗАНЯТИЯ</span>
              <h2 className={styles["section-title"]}>С чего начнём?</h2>
              <p className={styles["section-description"]}>
                Выберите то, что хочется попробовать сегодня.
              </p>
            </div>
            <span className={styles["count-label"]}>{lessons.length} занятий</span>
          </div>
          <div className={styles["lesson-grid"]}>
            {lessons.map((lesson, i) => (
              <LessonCard key={lesson.id} lesson={lesson} i={i} progress={progress} />
            ))}
          </div>
        </section>
        <CareNote />
      </main>
      <footer className={`${styles["footer"]} ${layout["wrap"]}`}>
        С заботой о каждом слове <span className={styles["footer-mark"]}>✳</span>
      </footer>
    </>
  );
}

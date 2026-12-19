import homePage from "./home-page.module.css";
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
      <main className={layout.wrap}>
        <Hero />
        <section id="lessons" className={homePage.lessonsSection}>
          <div className={homePage.sectionHeading}>
            <div>
              <span className={homePage.overline}>ВАШИ ЗАНЯТИЯ</span>
              <h2 className={homePage.sectionTitle}>С чего начнём?</h2>
              <p className={homePage.sectionDescription}>
                Выберите то, что хочется попробовать сегодня.
              </p>
            </div>
            <span className={homePage.countLabel}>{lessons.length} занятий</span>
          </div>
          <div className={homePage.lessonGrid}>
            {lessons.map((lesson, i) => (
              <LessonCard key={lesson.id} lesson={lesson} i={i} progress={progress} />
            ))}
          </div>
        </section>
        <CareNote />
      </main>
      <footer className={`${homePage.footer} ${layout.wrap}`}>
        С заботой о каждом слове <span className={homePage.footerMark}>✳</span>
      </footer>
    </>
  );
}

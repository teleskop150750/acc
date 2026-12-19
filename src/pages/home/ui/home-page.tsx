import { LessonCard } from "./lesson-card";
import { useState } from "react";
import { Hero } from "./hero";
import { CareNote } from "./care-note";
import { Header } from "@/shared/ui/site-header";
import { lessons } from "@/entities/lesson";
import { readProgress } from "@/entities/progress";

export function HomePage() {
  const [progress] = useState(readProgress);
  return (
    <>
      <Header />
      <main className="home wrap">
        <Hero />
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
              <LessonCard key={lesson.id} lesson={lesson} i={i} progress={progress} />
            ))}
          </div>
        </section>
        <CareNote />
      </main>
      <footer className="footer wrap">
        С заботой о каждом слове <span>✳</span>
      </footer>
    </>
  );
}

import { useState } from "react";
import { ArrowRight, Heart } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Header } from "@/shared/ui/site-header";
import { lessons } from "@/entities/lesson";
import { readProgress } from "@/entities/progress";

export function HomePage() {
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

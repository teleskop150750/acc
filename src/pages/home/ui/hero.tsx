import { ArrowRight, Heart } from "lucide-react";

export function Hero() {
  return (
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
  );
}

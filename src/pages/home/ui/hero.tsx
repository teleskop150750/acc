import hero from "./hero.module.css";
import { ArrowRightIcon, HeartIcon } from "lucide-react";

export function Hero() {
  return (
    <section className={hero.root}>
      <div className={hero.copy}>
        <span className={hero.eyebrow}>
          <span className={hero.eyebrowDot} /> НЕБОЛЬШИЕ ШАГИ КАЖДЫЙ ДЕНЬ
        </span>
        <h1 className={hero.title}>
          Слова возвращаются
          <br />
          <em className={hero.emphasis}>с теплом и заботой.</em>
        </h1>
        <p className={hero.description}>
          Спокойные занятия для речи, которые можно проходить вместе с близкими. Без спешки, в
          удобном темпе.
        </p>
        <a className={hero.link} href="#lessons">
          Выбрать занятие <ArrowRightIcon size={19} />
        </a>
      </div>
      <div className={hero.art} aria-hidden="true">
        <div className={hero.artCircle}>
          <div className={hero.artCard}>
            <span className={hero.artSun}>✳</span>
            <span className={hero.artWord}>слово</span>
            <span className={hero.artLines} />
            <span className={`${hero.artLines} ${hero["artLines--short"]}`} />
          </div>
          <span className={hero.artHeart}>
            <HeartIcon className={hero.artHeartIcon} fill="currentColor" size={27} />
          </span>
          <span className={hero.artSpark}>✦</span>
        </div>
      </div>
    </section>
  );
}

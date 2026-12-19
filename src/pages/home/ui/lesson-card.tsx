import lessonCard from "./lesson-card.module.css";
import { Link } from "@tanstack/react-router";
import {
  ArrowRightIcon,
  BookOpenIcon,
  CalendarDaysIcon,
  CalendarIcon,
  ImageIcon,
  ListOrderedIcon,
  MessageCircleIcon,
  TextIcon,
} from "lucide-react";
import type { Lesson } from "#src/entities/lesson";
import type { Progress } from "#src/entities/progress";

const lessonIcons = {
  calendar: <CalendarIcon size={22} />,
  calendarDays: <CalendarDaysIcon size={22} />,
  speech: <MessageCircleIcon size={22} />,
  book: <BookOpenIcon size={22} />,
  text: <TextIcon size={22} />,
  image: <ImageIcon size={22} />,
  numbers: <ListOrderedIcon size={22} />,
} satisfies Record<Lesson["icon"], React.ReactNode>;

export function LessonCard({
  lesson,
  i,
  progress,
}: {
  lesson: Lesson;
  i: number;
  progress: Progress;
}) {
  return (
    <Link
      className={lessonCard.root}
      data-color={lesson.color}
      to="/lesson/$lessonId"
      params={{ lessonId: lesson.id }}
    >
      <div className={lessonCard.top}>
        <span className={lessonCard.number}>{String(i + 1).padStart(2, "0")}</span>
        <span className={lessonCard.icon} aria-hidden="true">
          {lessonIcons[lesson.icon]}
        </span>
      </div>
      <span className={lessonCard.tag}>{lesson.tag}</span>
      <h3 className={lessonCard.title}>{lesson.title}</h3>
      <p className={lessonCard.description}>{lesson.description}</p>
      <div className={lessonCard.bottom}>
        <span>
          {progress[lesson.id]?.completed
            ? "Завершено ✓"
            : progress[lesson.id]?.index
              ? `Продолжить · ${progress[lesson.id].index + 1} из ${lesson.steps.length}`
              : `${lesson.steps.length} заданий`}
        </span>
        <span className={lessonCard.arrow}>
          <ArrowRightIcon size={19} />
        </span>
      </div>
    </Link>
  );
}

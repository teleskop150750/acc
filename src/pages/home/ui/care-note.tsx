import careNote from "./care-note.module.css";
import { HeartIcon } from "lucide-react";

export function CareNote() {
  return (
    <section className={careNote.root}>
      <span className={careNote.icon}>
        <HeartIcon size={23} />
      </span>
      <div>
        <h3 className={careNote.title}>Самое главное — быть рядом</h3>
        <p className={careNote.description}>
          Дайте время на ответ, помогайте с подсказками и делайте перерывы, когда захочется. Занятия
          дополняют рекомендации логопеда.
        </p>
      </div>
    </section>
  );
}

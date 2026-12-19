import styles from "./care-note.module.css";
import { Heart } from "lucide-react";

export function CareNote() {
  return (
    <section className={styles["care-note"]}>
      <span className={styles["care-icon"]}>
        <Heart size={23} />
      </span>
      <div>
        <h3 className={styles["care-title"]}>Самое главное — быть рядом</h3>
        <p className={styles["care-description"]}>
          Дайте время на ответ, помогайте с подсказками и делайте перерывы, когда захочется. Занятия
          дополняют рекомендации логопеда.
        </p>
      </div>
    </section>
  );
}

import { Heart } from "lucide-react";

export function CareNote() {
  return (
    <section className="care-note">
      <span className="care-icon">
        <Heart size={23} />
      </span>
      <div>
        <h3>Самое главное — быть рядом</h3>
        <p>
          Дайте время на ответ, помогайте с подсказками и делайте перерывы, когда захочется. Занятия
          дополняют рекомендации логопеда.
        </p>
      </div>
    </section>
  );
}

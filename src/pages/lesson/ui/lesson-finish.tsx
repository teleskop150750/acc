import { Link } from "@tanstack/react-router";
import { Button } from "@ui-sdk/react/button";
import { Heart, House, RotateCcw } from "lucide-react";

export function LessonFinish({ restart }: { restart: () => void }) {
  return (
    <section className="finish-card">
      <span className="finish-icon">
        <Heart size={40} fill="currentColor" />
      </span>
      <span className="overline">ЗАНЯТИЕ ЗАВЕРШЕНО</span>
      <h1>Вы молодцы!</h1>
      <p>Вы прошли все задания. Можно отдохнуть или позаниматься ещё немного.</p>
      <div className="finish-actions">
        <Link className="primary-button" to="/">
          <House size={20} /> К занятиям
        </Link>
        <Button className="secondary-button" onClick={restart}>
          <RotateCcw size={19} /> Начать заново
        </Button>
      </div>
    </section>
  );
}

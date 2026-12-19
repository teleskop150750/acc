import { describe, expect, it } from "vite-plus/test";
import { existsSync, statSync } from "node:fs";
import { lessons } from "./model/lessons";
import { phrases } from "../../shared/lib/audio";
import type { PhraseKey } from "../../shared/lib/audio";

const entries: Record<string, { text: string; audio: string | null }> = phrases;

describe("материалы занятий", () => {
  it("содержат существующие фразы и корректные ответы", () => {
    for (const lesson of lessons) {
      expect(entries[lesson.titleAudio]?.text).toBe(lesson.title);
      expect(lesson.exercises.length).toBeGreaterThan(0);
      expect(new Set(lesson.exercises.map((exercise) => exercise.id)).size).toBe(
        lesson.exercises.length,
      );
      for (const exercise of lesson.exercises) {
        expect(entries[exercise.instruction]?.text).toBeTruthy();
        expect(exercise.steps.length).toBeGreaterThan(0);
        expect(new Set(exercise.steps.map((step) => step.id)).size).toBe(exercise.steps.length);
        for (const step of exercise.steps) {
          if (exercise.kind !== "match") {
            expect(entries[step.display]?.text).toBeTruthy();
            for (const option of step.options ?? []) expect(entries[option]?.text).toBeTruthy();
          }
          if (step.answer) {
            expect(step.options).toContain(step.answer);
            if (exercise.kind === "match") expect(step.answer).toBe(step.display);
          }
        }
      }
    }
  });

  it("представляют прямой и обратный счёт отдельными этапами", () => {
    const exercises = lessons.find((lesson) => lesson.id === "today")!.exercises;
    expect(
      exercises.find((exercise) => exercise.id === "count_up")!.steps.map((step) => step.display),
    ).toEqual(Array.from({ length: 10 }, (_, index) => `number.${index + 1}`));
    expect(
      exercises.find((exercise) => exercise.id === "count_down")!.steps.map((step) => step.display),
    ).toEqual(Array.from({ length: 10 }, (_, index) => `number.${10 - index}`));
  });

  it("включают офлайн-озвучку инструкций, образцов и служебных сообщений", () => {
    const keys = new Set<PhraseKey>([
      "feedback.correct",
      "feedback.try_again",
      "feedback.hint",
      "instruction.choose_circles",
    ]);
    for (const lesson of lessons) {
      keys.add(lesson.titleAudio);
      for (const exercise of lesson.exercises) {
        keys.add(exercise.instruction);
        for (const step of exercise.steps) {
          if (
            exercise.kind !== "match" &&
            (exercise.kind === "choice" ||
              exercise.kind === "repeat" ||
              exercise.kind === "picture")
          ) {
            keys.add(step.display as PhraseKey);
            if (exercise.kind === "choice" || exercise.kind === "picture") {
              for (const option of step.options ?? []) keys.add(option as PhraseKey);
            }
          }
        }
      }
    }
    for (const key of keys) expect(entries[key]?.audio, key).toBeTruthy();
    for (const { audio } of Object.values(entries)) {
      if (!audio) continue;
      const path = `public/audio/${audio}`;
      expect(existsSync(path)).toBe(true);
      expect(statSync(path).size).toBeGreaterThan(44);
    }
  });
});

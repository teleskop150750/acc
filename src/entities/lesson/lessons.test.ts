import { describe, expect, it } from "vite-plus/test";
import { existsSync, statSync } from "node:fs";
import { lessons } from "./model/lessons";
import { phrases } from "../../shared/lib/audio";
import type { PhraseKey } from "../../shared/lib/audio";

const entries: Record<string, { text: string; audio: string | null }> = phrases;

describe("материалы занятий", () => {
  it("содержат существующие фразы и корректные ответы", () => {
    for (const lesson of lessons) {
      expect(lesson.steps.length).toBeGreaterThan(0);
      for (const step of lesson.steps) {
        expect(entries[step.instruction]?.text).toBeTruthy();
        if (step.kind !== "match") {
          expect(entries[step.display]?.text).toBeTruthy();
          for (const option of step.options ?? []) expect(entries[option]?.text).toBeTruthy();
        }
        if (step.answer) {
          expect(step.options).toContain(step.answer);
          if (step.kind === "match") expect(step.answer).toBe(step.display);
        }
      }
    }
  });

  it("включают офлайн-озвучку инструкций, образцов и служебных сообщений", () => {
    const keys = new Set<PhraseKey>([
      "feedback.correct",
      "feedback.try_again",
      "feedback.hint",
      "instruction.choose_circles",
    ]);
    for (const lesson of lessons) {
      for (const step of lesson.steps) {
        keys.add(step.instruction);
        if (step.kind === "choice" || step.kind === "repeat" || step.kind === "picture") {
          keys.add(step.display);
        }
        if (step.kind === "choice" || step.kind === "picture") {
          for (const option of step.options ?? []) keys.add(option);
        }
      }
    }
    for (const key of keys) expect(entries[key]?.audio).toBeTruthy();
    for (const { audio } of Object.values(entries)) {
      if (!audio) continue;
      const path = `public/audio/${audio}`;
      expect(existsSync(path)).toBe(true);
      expect(statSync(path).size).toBeGreaterThan(44);
    }
  });
});

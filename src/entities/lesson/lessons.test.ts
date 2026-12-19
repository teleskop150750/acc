import { describe, expect, it } from "vite-plus/test";
import { existsSync, statSync } from "node:fs";
import lessons from "./model/lessons.json";
import audio from "../../shared/lib/audio/audio-files.json";

describe("материалы занятий", () => {
  it("содержат ответы среди вариантов и корректное количество кружков", () => {
    for (const lesson of lessons) {
      expect(lesson.steps.length).toBeGreaterThan(0);
      for (const step of lesson.steps) {
        if ("answer" in step && step.answer) {
          expect(step.options).toContain(step.answer);
          if (step.kind === "match") expect(step.answer).toBe(step.display);
        }
      }
    }
  });
  it("включают офлайн-озвучку инструкций и образцов", () => {
    const files: Record<string, string> = audio;
    for (const lesson of lessons)
      for (const step of lesson.steps) {
        expect(files[step.instruction]).toBeTruthy();
        if (["choice", "repeat", "picture"].includes(step.kind))
          expect(files[step.display]).toBeTruthy();
      }
    for (const filename of Object.values(files)) {
      const path = `public/audio/${filename}`;
      expect(existsSync(path)).toBe(true);
      expect(statSync(path).size).toBeGreaterThan(44);
    }
  });
});

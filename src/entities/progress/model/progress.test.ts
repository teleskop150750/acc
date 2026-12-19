import { afterEach, describe, expect, it, vi } from "vite-plus/test";
import { readProgress } from "./progress";

afterEach(() => vi.unstubAllGlobals());

describe("сохранение прогресса", () => {
  it("переносит прежние позиции, включая оба задания со счётом", () => {
    vi.stubGlobal("localStorage", {
      getItem: () =>
        JSON.stringify({
          today: { index: 4, completed: false },
          week: { index: 3, completed: false },
          words: { index: 0, completed: true },
        }),
    });
    expect(readProgress()).toEqual({
      today: { version: 2, exerciseId: "count_down", stepId: "number-10", completed: false },
      week: {
        version: 2,
        exerciseId: "listen_repeat",
        stepId: "weekday-thursday",
        completed: false,
      },
      words: { version: 2, exerciseId: "listen_repeat", stepId: "word-house", completed: true },
    });
  });

  it("восстанавливает новый формат и пропускает несуществующие этапы", () => {
    vi.stubGlobal("localStorage", {
      getItem: () =>
        JSON.stringify({
          week: {
            version: 2,
            exerciseId: "listen_repeat",
            stepId: "weekday-friday",
            completed: false,
          },
          today: { version: 2, exerciseId: "count_up", stepId: "missing", completed: false },
        }),
    });
    expect(readProgress()).toEqual({
      week: { version: 2, exerciseId: "listen_repeat", stepId: "weekday-friday", completed: false },
    });
  });
});

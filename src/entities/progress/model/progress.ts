import { lessons } from "#src/entities/lesson";

export type ProgressEntry = { version: 2; exerciseId: string; stepId: string; completed: boolean };
export type Progress = Record<string, ProgressEntry>;

export function readProgress(): Progress {
  try {
    const stored = JSON.parse(localStorage.getItem("ryadom-progress") || "{}");
    const progress: Progress = {};
    for (const lesson of lessons) {
      const entry = stored[lesson.id];
      if (!entry || typeof entry !== "object") continue;
      if (entry.version === 2) {
        const exercise = lesson.exercises.find((item) => item.id === entry.exerciseId);
        if (exercise?.steps.some((step) => step.id === entry.stepId)) {
          progress[lesson.id] = {
            version: 2,
            exerciseId: entry.exerciseId,
            stepId: entry.stepId,
            completed: entry.completed === true,
          };
        }
      } else {
        const flat = lesson.exercises.flatMap((exercise) =>
          (lesson.id === "today" ? exercise.steps.slice(0, 1) : exercise.steps).map((step) => ({
            exercise,
            step,
          })),
        );
        const index = Number.isInteger(entry.index)
          ? Math.max(0, Math.min(entry.index, flat.length - 1))
          : 0;
        const position = flat[index];
        if (position)
          progress[lesson.id] = {
            version: 2,
            exerciseId: position.exercise.id,
            stepId: position.step.id,
            completed: entry.completed === true,
          };
      }
    }
    return progress;
  } catch {
    return {};
  }
}

export function saveProgress(progress: Progress) {
  try {
    localStorage.setItem("ryadom-progress", JSON.stringify(progress));
  } catch {
    /* Хранилище может быть недоступно. */
  }
}

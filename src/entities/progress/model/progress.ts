export type Progress = Record<string, { index: number; completed: boolean }>;

export function readProgress(): Progress {
  try {
    return JSON.parse(localStorage.getItem("ryadom-progress") || "{}");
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

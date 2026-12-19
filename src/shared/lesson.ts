import lessonsData from "../lessons.json";

export type Step = {
  kind: string;
  instruction: string;
  display: string;
  options?: string[];
  answer?: string;
};

export type Lesson = {
  id: string;
  title: string;
  description: string;
  tag: string;
  color: string;
  steps: Step[];
};

export type Progress = Record<string, { index: number; completed: boolean }>;

export const lessons: Lesson[] = lessonsData;

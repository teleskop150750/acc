import type { PhraseKey } from "#src/shared/lib/audio";

export { lessons } from "./lessons";

type PhraseStep = {
  id: string;
  kind: "speak" | "repeat" | "choice" | "picture";
  instruction: PhraseKey;
  display: PhraseKey;
  options?: PhraseKey[];
  answer?: PhraseKey;
};

type MatchStep = {
  id: string;
  kind: "match";
  instruction: PhraseKey;
  display: string;
  options?: string[];
  answer?: string;
};

export type Step = PhraseStep | MatchStep;
type PhraseExercise = {
  id: string;
  kind: PhraseStep["kind"];
  instruction: PhraseKey;
  autoPlayStep: boolean;
  steps: Omit<PhraseStep, "kind" | "instruction">[];
};
type MatchExercise = {
  id: string;
  kind: "match";
  instruction: PhraseKey;
  autoPlayStep: boolean;
  steps: Omit<MatchStep, "kind" | "instruction">[];
};
export type Exercise = PhraseExercise | MatchExercise;
export type Lesson = {
  id: string;
  title: string;
  titleAudio: PhraseKey;
  description: string;
  tag: string;
  color: string;
  icon: "calendar" | "calendarDays" | "speech" | "book" | "text" | "image" | "numbers";
  exercises: Exercise[];
};

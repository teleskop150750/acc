import type { PhraseKey } from "#src/shared/lib/audio";

export { lessons } from "./lessons";

type PhraseStep = {
  kind: "speak" | "repeat" | "choice" | "picture";
  instruction: PhraseKey;
  display: PhraseKey;
  options?: PhraseKey[];
  answer?: PhraseKey;
};

type MatchStep = {
  kind: "match";
  instruction: PhraseKey;
  display: string;
  options?: string[];
  answer?: string;
};

export type Step = PhraseStep | MatchStep;

export type Lesson = {
  id: string;
  title: string;
  description: string;
  tag: string;
  color: string;
  icon: "calendar" | "calendarDays" | "speech" | "book" | "text" | "image" | "numbers";
  steps: Step[];
};

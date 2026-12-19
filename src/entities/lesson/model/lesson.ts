export { lessons } from "./lessons";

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
  icon: "calendar" | "calendarDays" | "speech" | "book" | "text" | "image" | "numbers";
  steps: Step[];
};

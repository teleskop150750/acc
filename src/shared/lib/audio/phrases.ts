import phrases from "./phrases.json";

export type PhraseKey = keyof typeof phrases;

export function phrase(key: PhraseKey): string {
  return phrases[key].text;
}

export { phrases };

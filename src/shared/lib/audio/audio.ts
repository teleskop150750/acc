import { phrases, type PhraseKey } from "./phrases";

let playing: HTMLAudioElement | undefined;

export function play(key: PhraseKey, onEnded?: () => void) {
  playing?.pause();
  const file = phrases[key].audio;
  if (!file) return;
  playing = new Audio(`${import.meta.env.BASE_URL}audio/${file}`);
  if (onEnded) playing.onended = onEnded;
  playing.play().catch(() => {});
}

export function stopPlaying() {
  playing?.pause();
}

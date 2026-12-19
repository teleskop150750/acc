import { phrases, type PhraseKey } from "./phrases";

let playing: HTMLAudioElement | undefined;
let generation = 0;

export function play(key: PhraseKey, onEnded?: () => void) {
  stopPlaying();
  const token = generation;
  const file = phrases[key].audio;
  if (!file) {
    onEnded?.();
    return;
  }
  const audio = new Audio(`${import.meta.env.BASE_URL}audio/${file}`);
  playing = audio;
  audio.onended = () => {
    if (generation === token) onEnded?.();
  };
  audio.onerror = () => {
    if (generation === token) onEnded?.();
  };
  audio.play().catch(() => {
    if (generation === token) onEnded?.();
  });
}

export function stopPlaying() {
  generation += 1;
  if (playing) {
    playing.onended = null;
    playing.onerror = null;
    playing.pause();
    playing = undefined;
  }
}

export function playSequence(keys: PhraseKey[]) {
  const next = (index: number) => {
    if (index < keys.length) play(keys[index], () => next(index + 1));
  };
  stopPlaying();
  next(0);
}

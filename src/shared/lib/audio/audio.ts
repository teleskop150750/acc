import audioFiles from "./audio-files.json";

const sounds: Record<string, string> = audioFiles;
let playing: HTMLAudioElement | undefined;

export function play(text: string, onEnded?: () => void) {
  playing?.pause();
  if (!sounds[text]) return;
  playing = new Audio(`${import.meta.env.BASE_URL}audio/${sounds[text]}`);
  if (onEnded) playing.onended = onEnded;
  playing.play().catch(() => {});
}

export function stopPlaying() {
  playing?.pause();
}

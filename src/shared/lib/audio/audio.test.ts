import { afterEach, describe, expect, it, vi } from "vite-plus/test";
import { play, playSequence, stopPlaying } from "./audio";

afterEach(() => {
  stopPlaying();
  vi.unstubAllGlobals();
});

describe("очередь озвучивания", () => {
  it("воспроизводит фразы по порядку и отменяет оставшиеся после остановки", () => {
    const audios: {
      onended: (() => void) | null;
      onerror: (() => void) | null;
      play: () => Promise<void>;
      pause: () => void;
    }[] = [];
    class AudioMock {
      onended: (() => void) | null = null;
      onerror: (() => void) | null = null;
      play = () => Promise.resolve();
      pause = vi.fn();
      constructor() {
        audios.push(this);
      }
    }
    vi.stubGlobal("Audio", AudioMock);
    playSequence(["instruction.listen_repeat", "weekday.monday", "weekday.tuesday"]);
    expect(audios).toHaveLength(1);
    audios[0].onended?.();
    expect(audios).toHaveLength(2);
    const staleCallback = audios[1].onended;
    stopPlaying();
    staleCallback?.();
    expect(audios).toHaveLength(2);
    play("weekday.wednesday");
    expect(audios).toHaveLength(3);
  });
});

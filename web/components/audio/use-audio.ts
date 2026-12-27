'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

const RATES = [1, 1.25, 1.5, 0.75] as const;

interface AudioState {
  readonly playing: boolean;
  /** Pressed at least once, so the page is now about listening. */
  readonly started: boolean;
  readonly failed: boolean;
  readonly time: number;
  readonly rate: number;
}

const START: AudioState = { playing: false, started: false, failed: false, time: 0, rate: 1 };

/** One recording and the few things a listener does with it. The browser's own player does the work. */
export function useAudio(seconds: number) {
  const ref = useRef<HTMLAudioElement>(null);
  const [state, setState] = useState(START);

  useEffect(() => {
    const audio = ref.current;
    if (!audio) return undefined;
    const put = (change: Partial<AudioState>) => () => setState((now) => ({ ...now, ...change }));
    const tell = (): void => setState((now) => ({ ...now, time: audio.currentTime }));
    const listeners: readonly [string, () => void][] = [
      ['play', put({ playing: true, started: true, failed: false })],
      ['pause', put({ playing: false })],
      ['timeupdate', tell],
      ['seeking', tell],
    ];
    listeners.forEach(([name, act]) => audio.addEventListener(name, act));
    return () => listeners.forEach(([name, act]) => audio.removeEventListener(name, act));
  }, []);

  const play = useCallback(() => {
    // Being stopped before it began is not a failure; anything else is, and the listener is told.
    ref.current?.play().catch((error: unknown) => {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      setState((now) => ({ ...now, playing: false, failed: true }));
      ref.current?.load();
    });
  }, []);

  const act = useMemo(
    () => ({
      play,
      toggle: () => (ref.current?.paused ? play() : ref.current?.pause()),
      seek: (to: number) => {
        if (ref.current) ref.current.currentTime = Math.min(Math.max(to, 0), seconds - 0.1);
      },
      jump: (by: number) => {
        if (ref.current) ref.current.currentTime = Math.min(Math.max(ref.current.currentTime + by, 0), seconds - 0.1);
      },
      nextRate: () =>
        setState((now) => {
          const rate = RATES[(RATES.findIndex((item) => item === now.rate) + 1) % RATES.length] ?? 1;
          // Both, because loading the recording again would bring the usual speed back.
          if (ref.current) Object.assign(ref.current, { playbackRate: rate, defaultPlaybackRate: rate });
          return { ...now, rate };
        }),
    }),
    [play, seconds],
  );
  return { ref, state, act };
}

export type AudioActs = ReturnType<typeof useAudio>['act'];

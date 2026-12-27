'use client';

import { useEffect, useRef, useState, type RefObject } from 'react';
import { rewindOf, sceneAt, type Spot } from '@/lib/audio/clock';
import type { AudioText, Recording } from '@/lib/audio/types';
import type { StoryId } from '@/components/story/timelines';
import type { AudioActs } from './use-audio';
import { linkStage } from './stage-link';

const QUIET = '(prefers-reduced-motion: reduce)';

interface StageInput {
  readonly self: RefObject<HTMLElement | null>;
  readonly audio: RefObject<HTMLAudioElement | null>;
  readonly started: boolean;
  readonly story: StoryId;
  readonly recording: Recording;
  readonly text: Pick<AudioText, 'chapters'>;
}

/** From the first press of play the picture moves with the voice, unless the visitor asked for stillness. */
export const useStage = ({ self, audio, started, story, recording, text }: StageInput): void => {
  const input = useRef({ recording, rewind: rewindOf(text, recording) });
  useEffect(() => {
    const root = self.current?.closest<HTMLElement>('[data-audio]');
    if (!started || !root || !audio.current || window.matchMedia(QUIET).matches) return undefined;
    let untie = (): void => undefined;
    let gone = false;
    root.setAttribute('data-told', '');
    const place = (seconds: number, finished: number) => sceneAt({ ...input.current, finished }, seconds);
    linkStage({ root, audio: audio.current, story, sceneAt: place })
      .then((undo) => (gone ? undo() : (untie = undo)))
      // Without its movement the picture stays finished, and the recording plays on.
      .catch(() => undefined);
    return () => {
      gone = true;
      root.removeAttribute('data-told');
      untie();
    };
  }, [self, audio, started, story]);
};

/** The written text under the player: the sentence being said is marked, and each chapter's button plays it. */
export const useTranscript = (id: string, now: Spot & { readonly started: boolean }, act: AudioActs): void => {
  const { chapter, line, started } = now;
  useEffect(() => {
    const list = document.getElementById(id);
    const press = (event: MouseEvent): void => {
      const button = (event.target as Element).closest<HTMLElement>('[data-seek]');
      if (!button) return;
      act.seek(Number(button.dataset.seek));
      act.play();
    };
    list?.addEventListener('click', press);
    return () => list?.removeEventListener('click', press);
  }, [id, act]);
  useEffect(() => {
    if (!started) return undefined;
    const said = document.getElementById(id)?.querySelector(`[data-line="${chapter}.${line}"]`);
    said?.setAttribute('data-now', '');
    return () => said?.removeAttribute('data-now');
  }, [id, chapter, line, started]);
};

/** True while the player itself is off the screen. */
export const useAway = (self: RefObject<HTMLElement | null>): boolean => {
  const [away, setAway] = useState(false);
  useEffect(() => {
    if (!self.current) return undefined;
    const watch = new IntersectionObserver(([entry]) => setAway(!entry?.isIntersecting));
    watch.observe(self.current);
    return () => watch.disconnect();
  }, [self]);
  return away;
};

/** What the phone's lock screen shows and can press while the recording plays. */
export const useLockScreen = (started: boolean, act: AudioActs, by: { title: string; album: string }): void => {
  const { title, album } = by;
  useEffect(() => {
    if (!started || !('mediaSession' in navigator)) return undefined;
    const { mediaSession } = navigator;
    mediaSession.metadata = new MediaMetadata({ title, album });
    const keys: readonly [MediaSessionAction, () => void][] = [
      ['seekbackward', () => act.jump(-10)],
      ['seekforward', () => act.jump(10)],
    ];
    keys.forEach(([name, press]) => mediaSession.setActionHandler(name, press));
    return () => {
      mediaSession.metadata = null;
      keys.forEach(([name]) => mediaSession.setActionHandler(name, null));
    };
  }, [title, album, started, act]);
};

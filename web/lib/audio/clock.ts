import type { AudioText, Recording } from './types';

export interface Spot {
  readonly chapter: number;
  readonly line: number;
}

/** The last of a rising list of moments that has already come, or the first one before any has. */
const lastReached = (moments: readonly number[], seconds: number): number =>
  Math.max(moments.filter((moment) => moment <= seconds).length - 1, 0);

/** The sentence being said at a moment, or the first one before anything is said. */
export const spotAt = ({ starts }: Recording, seconds: number): Spot => {
  const chapter = lastReached(
    starts.map((lines) => lines[0] ?? 0),
    seconds,
  );
  return { chapter, line: lastReached(starts[chapter] ?? [], seconds) };
};

/** When a chapter starts; the end of the recording for the one after the last. */
export const chapterStart = ({ starts, seconds }: Recording, chapter: number): number =>
  starts[chapter]?.[0] ?? seconds;

/** From when to when the finished picture runs back to its first scene, if the text asks for it. */
export const rewindOf = (text: Pick<AudioText, 'chapters'>, { starts }: Recording): readonly [number, number] => {
  const line = text.chapters[0]?.lines.findIndex((item) => item.rewind) ?? -1;
  const first = starts[0] ?? [];
  return line < 0 ? [0, 0] : [first[line] ?? 0, first[line + 1] ?? 0];
};

const smooth = (part: number): number => part * part * (3 - 2 * part);

interface Scene {
  readonly recording: Recording;
  readonly rewind: readonly [number, number];
  /** The moment of the drawn story where its picture is finished, in scenes. */
  readonly finished: number;
}

/**
 * Where the drawn story stands at a moment of the recording. A story has one scene for each chapter, so a scene
 * lasts as long as its chapter does. It opens on the finished picture, which then runs back to the beginning.
 */
export const sceneAt = ({ recording, rewind: [from, to], finished }: Scene, seconds: number): number => {
  if (seconds < from) return finished;
  if (seconds < to) return finished * (1 - smooth((seconds - from) / (to - from)));
  const { chapter } = spotAt(recording, seconds);
  const start = chapter === 0 ? to : chapterStart(recording, chapter);
  const part = (seconds - start) / (chapterStart(recording, chapter + 1) - start);
  return Math.min(chapter + Math.min(Math.max(part, 0), 1), finished);
};

/** 83 seconds as 1:23. */
export const clock = (seconds: number): string => {
  const whole = Math.max(0, Math.floor(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
};

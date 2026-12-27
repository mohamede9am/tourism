import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { chapterStart, clock, rewindOf, sceneAt, spotAt } from '../lib/audio/clock';
import { listAudioStops } from '../lib/audio/repository';
import { audioStops } from '../lib/content/seed/audio';
import { listArticles, tourById } from '../lib/content/repository';
import { storyOf } from '../components/story';
import { pyramidStory } from '../lib/stories/pyramids';
import { cairoStory } from '../lib/stories/cairo';
import { tombStory } from '../lib/stories/tutankhamun';

const SECTIONS = ['en', 'ar'] as const;
const SCENES: Readonly<Record<string, number | undefined>> = {
  'how-pyramids-built': pyramidStory.en?.steps.length,
  'tutankhamun-tomb-and-treasure': tombStory.en?.steps.length,
  'historic-cairo-thousand-years': cairoStory.en?.steps.length,
};
const numbers = (text: string): string[] => text.replace(/(\d),(?=\d{3})/g, '$1').match(/\d+(\.\d+)?/g) ?? [];

describe.each(audioStops.map((stop) => [stop.id, stop] as const))('the audio stop %s', (_id, stop) => {
  it('has a chapter for every scene of its story, in both languages', () => {
    SECTIONS.forEach((section) => {
      expect(storyOf(section, stop.story)).not.toBeNull();
      expect(stop.t[section]?.chapters.length).toBe(SCENES[stop.story]);
    });
  });

  it('gives no number that its articles do not give', () => {
    SECTIONS.forEach((section) => {
      const articles = listArticles(section, 'history').filter((item) => stop.articleIds.includes(item.id));
      const given = new Set(numbers(JSON.stringify(articles.map((item) => item.text))));
      const lines = stop.t[section]?.chapters.flatMap((chapter) => chapter.lines) ?? [];
      expect(lines.flatMap((line) => numbers(line.text)).filter((value) => !given.has(value))).toEqual([]);
    });
  });

  it('gives the voice every number in words', () => {
    const lines = SECTIONS.flatMap((section) => stop.t[section]?.chapters.flatMap((chapter) => chapter.lines) ?? []);
    expect(lines.map((line) => line.say ?? line.text).filter((said) => /\d/.test(said))).toEqual([]);
  });

  it('is recorded, sentence by sentence, and leads to a tour', () => {
    SECTIONS.forEach((section) => {
      const view = listAudioStops(section).find((item) => item.id === stop.id);
      expect(view?.recording.starts.map((lines) => lines.length)).toEqual(
        view?.text.chapters.map((chapter) => chapter.lines.length),
      );
      const file = view?.recording.src.split('?')[0] ?? 'missing';
      expect(existsSync(join(__dirname, '..', 'public', file))).toBe(true);
      expect(tourById(section, stop.primaryTourId)).toBeTruthy();
    });
  });
});

describe('the clock of a stop', () => {
  const recording = { src: '', seconds: 30, starts: [[0.5, 4, 6], [10, 14], [20]] };
  const lines = [{ text: 'a' }, { text: 'b', rewind: true as const }, { text: 'c' }];
  const rewind = rewindOf({ chapters: [{ title: '', lines }] }, recording);
  const scene = (seconds: number): number => sceneAt({ recording, rewind, finished: 2.8 }, seconds);

  it('knows the sentence being said', () => {
    expect(spotAt(recording, 0)).toEqual({ chapter: 0, line: 0 });
    expect(spotAt(recording, 5)).toEqual({ chapter: 0, line: 1 });
    expect(spotAt(recording, 14)).toEqual({ chapter: 1, line: 1 });
    expect(spotAt(recording, 29)).toEqual({ chapter: 2, line: 0 });
    expect(chapterStart(recording, 3)).toBe(30);
  });

  it('opens on the finished picture, runs back, then tells it scene by scene', () => {
    expect(scene(1)).toBe(2.8);
    expect(scene(5)).toBeCloseTo(1.4);
    expect(scene(6)).toBe(0);
    expect(scene(8)).toBeCloseTo(0.5);
    expect(scene(15)).toBeCloseTo(1.5);
    expect(scene(30)).toBe(2.8);
  });

  it('starts at the first scene when nothing asks to run back', () => {
    expect(rewindOf({ chapters: [{ title: '', lines: [{ text: 'a' }] }] }, recording)).toEqual([0, 0]);
  });

  it('writes a time as minutes and seconds', () => expect(clock(83.9)).toBe('1:23'));
});

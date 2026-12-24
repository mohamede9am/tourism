import { describe, expect, it } from 'vitest';
import { listArticles } from '../lib/content/repository';
import { cairoStory } from '../lib/stories/cairo';
import { pyramidStory } from '../lib/stories/pyramids';
import { tombStory } from '../lib/stories/tutankhamun';

const STORIES = [
  ['how-pyramids-built', pyramidStory],
  ['tutankhamun-tomb-and-treasure', tombStory],
  ['historic-cairo-thousand-years', cairoStory],
] as const;

/** Every number in a text, without the comma of its thousands. */
const numbers = (text: string): string[] => text.replace(/(\d),(?=\d{3})/g, '$1').match(/\d+(\.\d+)?/g) ?? [];

describe('the stories', () => {
  it.each(STORIES)('%s tells the same scenes in both languages', (_id, texts) => {
    expect(texts.ar?.steps.length).toBe(texts.en?.steps.length);
    expect(texts.ar?.labels.length).toBe(texts.en?.labels.length);
  });

  it.each(STORIES)('%s gives no number that its article does not give', (id, texts) => {
    (['en', 'ar'] as const).forEach((section) => {
      const article = listArticles(section, 'history').find((item) => item.id === id);
      const given = new Set(numbers(JSON.stringify(article?.text)));
      const told = (texts[section]?.steps ?? []).flatMap((step) => numbers(`${step.title} ${step.text}`));
      expect(told.filter((value) => !given.has(value))).toEqual([]);
    });
  });
});

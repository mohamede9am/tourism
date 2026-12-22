import { describe, expect, it } from 'vitest';
import { parseInline, plainInline, resolveInline } from '../lib/content/inline';
import { allContent } from '../lib/content/repository';

describe('inline links', () => {
  it('splits a paragraph into text and links, keeping the order', () => {
    expect(parseInline('See [[itinerary:cairo-2-days|two days]] first.')).toEqual([
      { type: 'text', text: 'See ' },
      { type: 'link', kind: 'itinerary', id: 'cairo-2-days', label: 'two days' },
      { type: 'text', text: ' first.' },
    ]);
    expect(parseInline('No links here.')).toEqual([{ type: 'text', text: 'No links here.' }]);
  });

  it('builds the path in the reader’s section and uses the page title when no words are given', () => {
    const [link] = resolveInline('en', '[[itinerary:cairo-2-days]]');
    expect(link?.href).toBe('/en/itineraries/two-days-in-cairo');
    expect(link?.text).toBe('Two days in Cairo: a day-by-day plan');
    expect(resolveInline('ar', '[[itinerary:cairo-2-days|يومان]]')[0]?.href).toBe('/ar/itineraries/يومان-في-القاهرة');
  });

  it('keeps the words and drops the link when the page does not exist', () => {
    expect(resolveInline('en', 'Read [[article:not-written|this one]].')).toEqual([
      { text: 'Read ' },
      { text: 'this one' },
      { text: '.' },
    ]);
    expect(plainInline('en', 'Read [[article:not-written|this one]].')).toBe('Read this one.');
  });

  it('every link written in an article points at a page that exists', () => {
    const broken = allContent().articles.flatMap((item) =>
      (['en', 'ar'] as const).flatMap((section) =>
        (item.t[section]?.sections ?? [])
          .flatMap((part) => part.paragraphs)
          .flatMap((paragraph) => parseInline(paragraph))
          .filter((part) => part.type === 'link')
          .filter((part) => !resolveInline(section, `[[${part.kind}:${part.id}]]`)[0]?.href)
          .map((part) => `${item.id} (${section}): ${part.kind}:${part.id}`),
      ),
    );
    expect(broken).toEqual([]);
  });
});

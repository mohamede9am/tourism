import { describe, expect, it } from 'vitest';
import { assistantCopy } from '../lib/assistant/copy';
import { answerQuestion } from '../lib/assistant/answer';
import { tokens } from '../lib/assistant/words';
import { bookingCopy } from '../lib/booking/copy';
import { allPhotos } from '../lib/content/images';
import { parseInline } from '../lib/content/inline';
import { allContent, listArticles, staticPage, tourById } from '../lib/content/repository';
import type { ArticleSection } from '../lib/content/types';
import { PHOTO_ALTS_DE } from '../lib/german/photos';
import { dictionary } from '../lib/i18n';
import { guideLanguageNames, inLanguage, languageOf } from '../lib/language';
import { navigation } from '../lib/navigation';
import { parsePeriod } from '../lib/period';
import { pageExists } from '../lib/section-pages';
import { openingText } from '../lib/stories/opening';
import { tripCopy } from '../lib/trip-copy';

const content = allContent();
const places = content.attractions.filter((place) => place.t.de);

/** Every string inside a value, in order. */
const strings = (value: unknown): string[] => {
  if (typeof value === 'string') return [value];
  if (typeof value === 'number') return [String(value)];
  if (Array.isArray(value)) return value.flatMap(strings);
  return value && typeof value === 'object' ? Object.values(value).flatMap(strings) : [];
};

const holes = (value: unknown): string[] =>
  strings(value).flatMap((text) => [...text.matchAll(/\{\w+\}/g)].map((match) => match[0]));

const WORDS = (
  'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen ' +
  'eighteen nineteen twenty'
).split(' ');
const ORDINALS = { fifth: 5, sixth: 6, thirteenth: 13, fourteenth: 14, fifteenth: 15, eighteenth: 18, nineteenth: 19 };

/** The numbers an English text gives, as digits: "5:00 PM" is 17, "twenty-two" is 22, "4,700" is 4700. */
const englishNumbers = (value: unknown): Set<string> => {
  const text = strings(value)
    .join(' ')
    .toLowerCase()
    .replace(/(\d{1,2}):00\s*pm/g, (_, hour: string) => String((Number(hour) % 12) + 12))
    .replace(/(\d),(\d{3})/g, '$1$2')
    .replace(/twenty-two/g, '22');
  const digits = text.match(/\d+(\.\d+)?/g) ?? [];
  const words = WORDS.flatMap((word, index) => (new RegExp(`\\b${word}\\b`).test(text) ? [String(index)] : []));
  const ordinals = Object.entries(ORDINALS).flatMap(([word, n]) => (text.includes(word) ? [String(n)] : []));
  return new Set([...digits, ...words, ...ordinals]);
};
const germanNumbers = (value: unknown): string[] =>
  strings(value)
    .join(' ')
    .replace(/(\d)\.(\d{3})(?!\d)/g, '$1$2')
    .replace(/(\d),(\d)/g, '$1.$2')
    .match(/\d+(\.\d+)?/g) ?? [];

/** The three heights are drawn in metres on the German page and in feet on the English one. */
const CONVERTED: Readonly<Record<string, readonly string[]>> = { 'giza-pyramids': ['147', '144', '66'] };

const shape = (sections: readonly ArticleSection[] = []) =>
  sections.map((part) =>
    (part.figures ?? []).map((figure) => [figure.type, 'items' in figure ? figure.items.length : figure.rows.length]),
  );

describe('German pages', () => {
  it('cover the places every tour with a German guide visits', () => {
    const visited = content.tours
      .filter((tour) => tour.guideLanguages.includes('de'))
      .flatMap((tour) => tour.attractionIds);
    expect(visited.filter((id) => !places.some((place) => place.id === id))).toEqual([]);
  });

  it.each(places.map((place) => [place.id, place] as const))('%s says what the English page says', (id, place) => {
    const { en, de } = place.t;
    if (!en || !de) throw new Error(`${id} has no English text`);
    expect(shape(de.sections)).toEqual(shape(en.sections));
    expect([de.facts.length, de.faq.length]).toEqual([en.facts.length, en.faq.length]);
    const known = englishNumbers([en.title, en.summary, en.body, en.facts, en.sections, en.faq]);
    const text = [de.title, de.summary, de.body, de.facts, de.sections, de.faq];
    const allowed = CONVERTED[id] ?? [];
    expect(germanNumbers(text).filter((n) => !known.has(n) && !allowed.includes(n))).toEqual([]);
  });

  it('never point at an article that is not written in German', () => {
    const written = new Set(
      (['guide', 'history'] as const).flatMap((kind) => listArticles('de', kind)).map((a) => a.id),
    );
    const texts = [...places.map((place) => place.t.de), ...content.articles.map((article) => article.t.de)];
    const linked = strings(texts)
      .flatMap(parseInline)
      .flatMap((part) => (part.type === 'link' && part.kind === 'article' ? [part.id] : []));
    expect(linked.filter((id) => !written.has(id))).toEqual([]);
  });

  it('gives every German tour the stops, times and places of the English one', () => {
    for (const tour of content.tours) {
      const plan = (section: 'en' | 'de') =>
        tour.t[section]?.itinerary.map(({ time, minutes, kind, attractionId }) => [time, minutes, kind, attractionId]);
      expect(plan('de')).toEqual(plan('en'));
      expect(tourById('de', tour.id)?.text.title).not.toBe(tour.t.en?.title);
    }
  });

  it('answers the questions of a German traveller from German sources', () => {
    for (const id of ['is-cairo-safe', 'egypt-tourist-visa']) {
      const sources = content.articles.find((article) => article.id === id)?.t.de?.sources ?? [];
      expect(sources[0]?.url).toContain('auswaertiges-amt.de');
    }
  });

  it('uses slugs without umlauts', () => {
    const slugs = Object.values(content)
      .flat()
      .flatMap((item) => (item.t.de ? [item.t.de.slug] : []));
    expect(slugs.filter((slug) => !/^[a-z0-9-]+$/.test(slug))).toEqual([]);
  });
});

describe('German words', () => {
  it.each([
    ['dictionary', dictionary('en'), dictionary('de')],
    ['booking', bookingCopy('en'), bookingCopy('de')],
    ['trip', tripCopy('en'), tripCopy('de')],
    ['assistant', assistantCopy('en'), assistantCopy('de')],
    ['opening', openingText('en'), openingText('de')],
  ])('%s keeps every blank and has every line', (_, en, de) => {
    expect([...holes(de)].sort()).toEqual([...holes(en)].sort());
    expect(strings(de).length).toBe(strings(en).length);
    expect(strings(de).filter((text) => !text.trim() || text.includes('PLACEHOLDER'))).toEqual([]);
  });

  it('describes every photo the site ships', () => {
    const missing = allPhotos().filter((photo) => photo.source !== 'library' && !PHOTO_ALTS_DE[photo.file]);
    expect(missing.map((photo) => photo.file)).toEqual([]);
  });

  it('has the fixed pages, with as many answers and paragraphs as the English', () => {
    for (const id of ['about', 'contact', 'faq', 'privacy'] as const) {
      const [en, de] = [staticPage('en', id), staticPage('de', id)];
      expect([de?.text.paragraphs.length, de?.text.faq.length]).toEqual([
        en?.text.paragraphs.length,
        en?.text.faq.length,
      ]);
    }
  });
});

describe('a section that opens with fewer pages', () => {
  it('has no index with nothing in it, and no link to one', () => {
    expect(pageExists('de', { type: 'guideIndex' })).toBe(true);
    expect(pageExists('de', { type: 'historyIndex' })).toBe(false);
    expect(pageExists('ru', { type: 'toursIndex' })).toBe(false);
    expect(pageExists('ru', { type: 'home' })).toBe(true);
    const paths = navigation('de').flatMap((group) => group.links.map((link) => link.href));
    expect(paths).toContain('/de/guide');
    expect(paths).not.toContain('/de/history');
  });
});

describe('languages', () => {
  it('fall back to English where a text is not written', () => {
    expect(languageOf('eg')).toBe('ar');
    expect(inLanguage('de', { en: 'one', ar: 'two' })).toBe('one');
    expect(inLanguage('de', { en: 'one', de: 'three' })).toBe('three');
  });

  it('put the reader’s own language first among the guides’', () => {
    const codes = ['en', 'ar', 'de', 'ru'];
    expect(guideLanguageNames('de', codes).map(({ name }) => name)).toEqual([
      'Deutsch',
      'Englisch',
      'Arabisch',
      'Russisch',
    ]);
    expect(guideLanguageNames('ar', codes)[0]?.code).toBe('ar');
    expect(guideLanguageNames('de', ['en', 'ar'])[0]?.code).toBe('en');
  });

  it('reads German dates', () => {
    expect(parsePeriod('um 2520–2494 v. Chr.')).toEqual({ from: -2520, to: -2494 });
    expect(parsePeriod('13. Jahrhundert v. Chr.')).toEqual({ from: -1300, to: -1201 });
    expect(parsePeriod('13.–14. Jahrhundert')).toEqual({ from: 1201, to: 1400 });
    expect(parsePeriod('1382–1389')).toEqual({ from: 1382, to: 1389 });
    expect(parsePeriod('vor rund 4.700 Jahren')).toBeNull();
  });
});

describe('the German assistant', () => {
  const ask = (question: string) => answerQuestion({ section: 'de', question, history: [] }, { model: null });

  it('brings German forms together', () => {
    expect(tokens('Pyramiden Pyramide', 'de')).toEqual(['pyramid', 'pyramid']);
    expect(tokens('Was kostet die Tour?', 'de')).toEqual(['preis', 'tour']);
    expect(tokens('Wann hat das Museum geöffnet?', 'de')).toEqual(tokens('Öffnungszeiten Museum', 'de').reverse());
  });

  it('says so when the site has no answer', async () => {
    expect((await ask('Gibt es Flüge nach Berlin?')).handoff).toBe(true);
  });

  it.each([
    ['Wann hat das Große Ägyptische Museum geöffnet?', '/de/attractions/grosses-aegyptisches-museum'],
    ['Brauche ich ein Visum für Ägypten?', '/de/guide/visum-aegypten'],
    [
      'Welche Tour führt zu den Pyramiden und ins Museum?',
      '/de/tours/pyramiden-gizeh-grosses-aegyptisches-museum-private-tour',
    ],
    ['Darf ich eine Drohne mitnehmen?', '/de/guide/ist-kairo-sicher'],
    ['Ist Kairo sicher?', '/de/guide/ist-kairo-sicher'],
    ['Kann ich mit dem Personalausweis einreisen?', '/de/guide/visum-aegypten'],
    ['Wo sind die Königsmumien?', '/de/attractions/nationalmuseum-der-aegyptischen-zivilisation'],
  ])('answers "%s" from the right page', async (question, path) => {
    expect((await ask(question)).quotes[0]?.path).toBe(path);
  });
});

import type { Infographic } from '../lib/content/types';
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
    expect(link?.text).toBe('Two days in Cairo: a plan you can change');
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

describe('place pages', () => {
  const places = allContent().attractions;
  const sections = ['en', 'ar'] as const;
  const paragraphsOf = (text: NonNullable<(typeof places)[number]['t']['en']>): string[] => [
    ...text.body,
    ...(text.sections ?? []).flatMap((part) => part.paragraphs),
  ];

  it('every link written in a place page points at a page that exists', () => {
    const broken = places.flatMap((place) =>
      sections.flatMap((section) =>
        paragraphsOf(place.t[section]!)
          .flatMap((paragraph) => parseInline(paragraph))
          .filter((part) => part.type === 'link')
          .filter((part) => !resolveInline(section, `[[${part.kind}:${part.id}]]`)[0]?.href)
          .map((part) => `${place.id} (${section}): ${part.kind}:${part.id}`),
      ),
    );
    expect(broken).toEqual([]);
  });

  it('a site the tours visit says what to see and how to visit, with facts and questions', () => {
    const thin = places
      .filter((place) => !place.partOf)
      .flatMap((place) =>
        sections
          .filter((section) => {
            const text = place.t[section]!;
            return (text.sections ?? []).length < 2 || text.facts.length < 4 || text.faq.length < 3;
          })
          .map((section) => `${place.id} (${section})`),
      );
    expect(thin).toEqual([]);
  });

  it('gives no price in a currency other than the US dollar, and no placeholder text', () => {
    const OTHER_MONEY = /EGP|L\.E|\bLE\b|جنيه|£|€|\bSAR\b|ريال/;
    const PLACEHOLDER = /added here once|تُضاف .* هنا بعد/;
    const offending = places.flatMap((place) =>
      sections
        .filter((section) => {
          const text = place.t[section]!;
          const words = [
            ...paragraphsOf(text),
            ...text.facts.map((fact) => fact.value),
            ...text.faq.map((entry) => entry.answer),
            JSON.stringify(text.sections ?? []),
          ].join(' ');
          return OTHER_MONEY.test(words) || PLACEHOLDER.test(words);
        })
        .map((section) => `${place.id} (${section})`),
    );
    expect(offending).toEqual([]);
  });

  it('keeps the same figures, facts and questions in both languages', () => {
    const shape = (text: NonNullable<(typeof places)[number]['t']['en']>): string =>
      [
        text.facts.length,
        text.faq.length,
        ...(text.sections ?? []).map((part) => `${part.paragraphs.length}:${(part.figures ?? []).map((f) => f.type)}`),
      ].join('|');
    const uneven = places.filter((place) => shape(place.t.en!) !== shape(place.t.ar!)).map((place) => place.id);
    expect(uneven).toEqual([]);
  });
});

describe('article rules from the style guide', () => {
  const content = allContent();

  it('every article is filed under topics that exist', () => {
    const topicIds = new Set(content.topics.map((topic) => topic.id));
    const lost = content.articles.flatMap((item) =>
      item.topicIds.filter((id) => !topicIds.has(id)).map((id) => `${item.id}: ${id}`),
    );
    expect(lost).toEqual([]);
  });

  it('every article sells a tour that exists', () => {
    const tourIds = new Set(content.tours.map((tour) => tour.id));
    expect(content.articles.filter((item) => !tourIds.has(item.primaryTourId)).map((item) => item.id)).toEqual([]);
  });

  it('no figure carries more than seven items, except a year, which has twelve months', () => {
    const size = (figure: Infographic): number => ('rows' in figure ? figure.rows.length : figure.items.length);
    const limit = (figure: Infographic): number => (figure.type === 'months' ? 12 : 7);
    const crowded = [...content.articles, ...content.attractions].flatMap((item) =>
      (['en', 'ar'] as const).flatMap((section) =>
        (item.t[section]?.sections ?? [])
          .flatMap((part) => part.figures ?? [])
          .filter((figure) => size(figure) > limit(figure))
          .map((figure) => `${item.id} (${section}): ${figure.title} has ${size(figure)}`),
      ),
    );
    expect(crowded).toEqual([]);
  });
});

import { SECTIONS, pathFor, type SectionCode } from '@siyaha/seo-core';
import { formatUsd } from '../booking/dates';
import { priceListOf, type PriceList } from '../booking/price-list';
import { plainInline } from '../content/inline';
import {
  listArticles,
  listAttractions,
  listItineraries,
  listPackages,
  listTours,
  staticPage,
} from '../content/repository';
import type { FaqEntry } from '../content/types';
import { dictionary, type Dictionary } from '../i18n';

/**
 * A piece of the site small enough to answer one question: a tour's overview, a place's facts, one section of an
 * article, one question with its answer. The assistant answers from these and from nothing else, so everything it
 * says is something a page already says, with that page to point at.
 */
export interface Passage {
  /** The page it comes from. */
  readonly title: string;
  readonly path: string;
  /** The part of the page: a heading, or the question it answers. */
  readonly heading: string;
  readonly text: string;
  /** True when the passage is a question with its answer: a matching question can be answered with it whole. */
  readonly isAnswer?: boolean;
  /** True for a tour's own overview: the passage to lead with when someone asks for a tour, a price or a booking. */
  readonly isTour?: boolean;
}

type Page = Pick<Passage, 'title' | 'path'>;

const answers = (page: Page, faq: readonly FaqEntry[]): Passage[] =>
  faq.map((entry) => ({ ...page, heading: entry.question, text: entry.answer, isAnswer: true }));

/** A tour sold on its page says so; one with a price list gives its price and that the team confirms it. */
const priceWords = (t: Dictionary, prices: PriceList | undefined): string => {
  if (!prices) return t.assistantAskPrice;
  const from = `${formatUsd(prices.fromMinor)} ${t.perPerson}.`;
  return prices.online ? `${t.assistantBookable} ${from}` : `${t.priceFrom} ${from} ${t.assistantAskPrice}`;
};

const tourPassages = (section: SectionCode): Passage[] => {
  const t = dictionary(section);
  const { language, dir } = SECTIONS[section];
  const names = new Intl.DisplayNames([language], { type: 'language' });
  const listed = new Intl.ListFormat(language, { type: 'conjunction' });
  const semi = dir === 'rtl' ? '؛ ' : '; ';
  return listTours(section).flatMap((tour) => {
    const page = { title: tour.text.title, path: pathFor(section, { type: 'tour', slug: tour.text.slug }) };
    const prices = priceListOf(section, tour.id);
    // The price comes second: it is what most people ask, and an answer shows the opening of a passage.
    const facts = [
      tour.text.summary,
      priceWords(t, prices),
      `${t.duration}: ${tour.durationHours} ${t.hours}.`,
      `${t.guideLanguages}: ${listed.format(tour.guideLanguages.map((code) => names.of(code) ?? code))}.`,
      tour.text.highlights.length ? `${t.highlights}: ${tour.text.highlights.join(semi)}.` : '',
    ];
    const plan = tour.text.itinerary.map((stop) => `${stop.time ?? ''} ${stop.name}. ${stop.description}`.trim());
    const terms = [
      `${t.included}: ${tour.text.included.join(semi)}.`,
      `${t.excluded}: ${tour.text.excluded.join(semi)}.`,
      `${t.pickup}: ${tour.text.pickup}`,
    ];
    return [
      { ...page, heading: tour.text.title, text: facts.filter(Boolean).join(' '), isTour: true },
      { ...page, heading: t.itinerary, text: plan.join(' ') },
      { ...page, heading: t.included, text: terms.join(' ') },
      ...answers(page, tour.text.faq),
    ].filter((passage) => passage.text.length > 12);
  });
};

const placePassages = (section: SectionCode): Passage[] =>
  listAttractions(section).flatMap((place) => {
    const page = { title: place.text.name, path: pathFor(section, { type: 'attraction', slug: place.text.slug }) };
    const facts = place.text.facts.map((fact) => `${fact.label}: ${fact.value}.`).join(' ');
    const plain = (paragraphs: readonly string[]): string =>
      paragraphs.map((paragraph) => plainInline(section, paragraph)).join(' ');
    return [
      { ...page, heading: place.text.title, text: [place.text.summary, facts, plain(place.text.body)].join(' ') },
      ...(place.text.sections ?? []).map((part) => ({ ...page, heading: part.heading, text: plain(part.paragraphs) })),
      ...answers(page, place.text.faq),
    ];
  });

const articlePassages = (section: SectionCode): Passage[] =>
  (['guide', 'history'] as const).flatMap((kind) =>
    listArticles(section, kind).flatMap((article) => {
      const type = kind === 'guide' ? 'guideArticle' : 'historyArticle';
      const page = { title: article.text.title, path: pathFor(section, { type, slug: article.text.slug }) };
      return [
        // The article's title is the question it was written for, and its opening is the answer.
        { ...page, heading: article.text.title, text: article.text.answer, isAnswer: true },
        ...article.text.sections.map((part) => ({
          ...page,
          heading: part.heading,
          text: part.paragraphs.map((paragraph) => plainInline(section, paragraph)).join(' '),
        })),
        ...answers(page, article.text.faq),
      ];
    }),
  );

const otherPassages = (section: SectionCode): Passage[] => {
  const plans = listItineraries(section).map((item) => ({
    title: item.text.title,
    path: pathFor(section, { type: 'itinerary', slug: item.text.slug }),
    heading: item.text.title,
    text: item.text.intro,
  }));
  const packages = listPackages(section).flatMap((item) => {
    const page = { title: item.text.title, path: pathFor(section, { type: 'package', slug: item.text.slug }) };
    const days = item.text.itinerary.map((day) => `${day.title}: ${day.description}`).join(' ');
    return [
      { ...page, heading: item.text.title, text: `${item.text.summary} ${days}` },
      ...answers(page, item.text.faq),
    ];
  });
  const pages = (['about', 'contact', 'faq'] as const).flatMap((id) => {
    const found = staticPage(section, id);
    if (!found) return [];
    const page = { title: found.text.title, path: pathFor(section, { type: 'static', page: id }) };
    return [
      { ...page, heading: found.text.title, text: found.text.paragraphs.join(' ') },
      ...answers(page, found.text.faq),
    ];
  });
  return [...plans, ...packages, ...pages].filter((passage) => passage.text.length > 12);
};

const CACHE = new Map<SectionCode, readonly Passage[]>();

/** Every passage of one section. Built once per server process: the content does not change while it runs. */
export const passagesOf = (section: SectionCode): readonly Passage[] => {
  const cached = CACHE.get(section);
  if (cached) return cached;
  const built = [
    ...tourPassages(section),
    ...placePassages(section),
    ...articlePassages(section),
    ...otherPassages(section),
  ];
  CACHE.set(section, built);
  return built;
};

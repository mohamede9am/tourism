import { checkArticle } from '@siyaha/seo-core';
import { describe, expect, it } from 'vitest';
import { packageProblem, toPackageBody, toPackageForm } from '../components/dashboard/packages/package-fields';
import { fromCatalogue, keepDates } from '../lib/content/dates';
import { mergeById } from '../lib/content/merge';
import { allContent } from '../lib/content/repository';
import { fromDraft, moved, toDraft, toParagraphs } from '../lib/dashboard/content/draft';
import { emptyFigure, fromForm, toForm } from '../lib/dashboard/content/figures';
import { contentAr, contentEn, fill } from '../lib/dashboard/content/i18n';
import { importItems } from '../lib/dashboard/content/import';
import { editorOptions } from '../lib/dashboard/content/options';
import type { SavedPackage, SavedText } from '../lib/dashboard/content/types';

const { articles, packages } = allContent();

describe('moving the site’s content into the dashboard', () => {
  it('sends tours and places before the packages and articles that name them', () => {
    const paths = importItems().map((item) => item.path);
    expect([...new Set(paths)]).toEqual(['catalog/tours', 'catalog/attractions', 'packages', 'content/articles']);
    expect(paths.filter((path) => path === 'content/articles')).toHaveLength(articles.length);
  });

  it('finds every article we already publish good enough to publish', () => {
    const blocked = articles.flatMap(({ id, t, ...article }) =>
      checkArticle({ ...article, texts: t })
        .filter((issue) => issue.level === 'error')
        .map((issue) => `${id}: ${issue.code} ${issue.value ?? ''}`),
    );
    expect(blocked).toEqual([]);
  });
});

describe('editing an article', () => {
  it('gives back exactly what it was given when nothing was changed', () => {
    for (const article of articles)
      for (const text of Object.values(article.t)) {
        const saved = { focusKeyword: '', ...text } as SavedText;
        expect(fromDraft(toDraft(saved))).toEqual({ ...saved, sections: saved.sections });
      }
  });

  it('keeps every figure whole through the form', () => {
    const figures = articles.flatMap((article) =>
      Object.values(article.t).flatMap((text) => text.sections.flatMap((part) => part.figures ?? [])),
    );
    expect(figures.length).toBeGreaterThan(20);
    for (const figure of figures) expect(fromForm(toForm(figure), figure)).toEqual(figure);
  });

  it('does not accept a half-filled figure', () => {
    expect(fromForm(emptyFigure('stats'))).toBeNull();
    const stats = { ...emptyFigure('bars'), title: 'Heights', rows: [['Khufu', 'tall']] };
    expect(fromForm(stats)).toBeNull();
    expect(
      fromForm({
        ...stats,
        rows: [
          ['Khufu', '146.6'],
          ['', ''],
        ],
      }),
    ).toMatchObject({
      items: [{ label: 'Khufu', value: 146.6 }],
    });
    const map = {
      ...emptyFigure('map'),
      title: 'Way',
      rows: [
        ['A', '30', '31', ''],
        ['B', '30.1', '31', ''],
      ],
    };
    expect(fromForm({ ...map, extra: '1>2' })).toMatchObject({ routes: [{ from: 0, to: 1 }] });
    expect(fromForm({ ...map, extra: '1>3' })).toBeNull();
  });

  it('cuts paragraphs at empty lines and joins broken ones', () => {
    expect(toParagraphs('one\ntwo\n\n\n three \n')).toEqual(['one two', 'three']);
    expect(moved(['a', 'b', 'c'], 2, -1)).toEqual(['a', 'c', 'b']);
  });
});

describe('the dashboard’s version of a page', () => {
  it('replaces, adds and hides by id', () => {
    const own = [
      { id: 'a', v: 1 },
      { id: 'b', v: 1 },
      { id: 'c', v: 1 },
    ];
    expect(
      mergeById(
        own,
        [
          { id: 'b', v: 2 },
          { id: 'd', v: 2 },
        ],
        ['c'],
      ),
    ).toEqual([
      { id: 'a', v: 1 },
      { id: 'b', v: 2 },
      { id: 'd', v: 2 },
    ]);
  });
});

describe('the date of a page', () => {
  const own = [{ id: 'a', updatedAt: '2026-01-01', t: { en: { title: 'A', faq: [] } } }];
  const copy = { updatedAt: '2026-12-23', t: { en: { title: 'A' } }, id: 'a' };

  it('stays the same when the page was only copied, and moves when it was changed', () => {
    expect(keepDates<object & { id: string; updatedAt: string }>(own, [copy])[0]?.updatedAt).toBe('2026-01-01');
    const edited = { ...copy, t: { en: { title: 'B' } } };
    expect(keepDates<object & { id: string; updatedAt: string }>(own, [edited])[0]?.updatedAt).toBe('2026-12-23');
  });
});

describe('the order of a list', () => {
  it('stays the site’s own when something is edited, with new items last', () => {
    const item = (id: string) => ({ id, updatedAt: '2026-01-01' });
    const order = fromCatalogue(['a', 'b', 'c'].map(item), ['new', 'c', 'a', 'b'].map(item)).map(({ id }) => id);
    expect(order).toEqual(['a', 'b', 'c', 'new']);
    expect(fromCatalogue([item('a')], [])).toEqual([item('a')]);
  });
});

describe('editing a package', () => {
  const saved = {
    ...packages[0],
    ref: 'cairo-4-days',
    status: 'published',
    texts: packages[0]?.t,
  } as unknown as SavedPackage;

  it('keeps every language with the right number of days when one is added', () => {
    const form = toPackageForm(saved, 'en');
    const body = toPackageBody(
      { ...form, days: [...form.days, { tourId: '', title: 'More', description: '' }] },
      saved,
      'en',
    );
    expect(body.days).toBe(saved.days + 1);
    expect(body.dayTourIds).toHaveLength(saved.days + 1);
    for (const text of Object.values(body.texts)) expect(text.itinerary).toHaveLength(saved.days + 1);
  });

  it('turns dollars into whole cents and says what is missing', () => {
    const form = { ...toPackageForm(saved, 'ar'), tiers: { comfort: '349.99', luxury: '' } };
    expect(toPackageBody(form, saved, 'ar').tiers).toEqual([
      { tier: 'comfort', fromPriceMinor: 34999 },
      { tier: 'luxury' },
    ]);
    expect(packageProblem({ ...form, tiers: {} })).toBe('needTier');
    expect(packageProblem(toPackageForm(null, 'ar'))).toBe('needDays');
  });
});

describe('words and choices', () => {
  const blanks = (value: unknown): unknown =>
    typeof value === 'string'
      ? (value.match(/\{\w+\}/g) ?? []).sort()
      : Object.fromEntries(Object.entries(value as object).map(([key, item]) => [key, blanks(item)]));

  it('has the same blanks to fill in both languages', () => {
    expect(blanks(contentAr)).toEqual(blanks(contentEn));
    expect(fill('{count} of {all}', { count: 1, all: 2 })).toBe('1 of 2');
  });

  it('offers every page of the site as a link, in each language', () => {
    const { links, tours } = editorOptions('ar');
    expect(tours.length).toBeGreaterThan(0);
    expect(links.ar?.length).toBe(links.en?.length);
    expect(links.ar?.every((link) => /^(tour|attraction|itinerary|article):[a-z0-9-]+$/.test(link.code))).toBe(true);
  });
});

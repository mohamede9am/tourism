import { describe, expect, it } from 'vitest';
import {
  checkArticle,
  figureNumbersNotInText,
  sameTopic,
  NOINDEX_ROUTE_TYPES,
  absoluteUrl,
  article,
  aggregateRows,
  auditPage,
  blocksPublishing,
  buildAlternates,
  buildIndexNowPayload,
  buildLlmsTxt,
  buildRobotsTxt,
  canonicalHostRedirect,
  chooseSection,
  faqPage,
  isDecaying,
  isValidSlug,
  keywordConflicts,
  negotiateSection,
  itemList,
  pathFor,
  recommend,
  renderUrlset,
  scoreOpportunity,
  serializeJsonLd,
  sitemapEntries,
  slugify,
  tourGraph,
  touristTrip,
  travelAgency,
  webSite,
  type PageFacts,
  type SectionCode,
} from '../src';

const BASE = 'https://example.test';
const LAUNCH: SectionCode[] = ['en', 'ar'];
const ALL: SectionCode[] = ['en', 'ar', 'de', 'ru', 'eg'];

describe('slugify', () => {
  it('makes ASCII slugs for English', () => {
    expect(slugify('Giza Pyramids & Grand Egyptian Museum: Private Tour', 'en')).toBe(
      'giza-pyramids-grand-egyptian-museum-private-tour',
    );
  });
  it('expands German umlauts', () => {
    expect(slugify('Tagesausflug nach Kairo für Größen', 'de')).toBe('tagesausflug-nach-kairo-fuer-groessen');
  });
  it('transliterates Russian', () => {
    expect(slugify('Экскурсия в Каир из Хургады', 'ru')).toBe('ekskursiya-v-kair-iz-khurgady');
  });
  it('keeps Arabic script, drops harakat and converts digits', () => {
    expect(slugify('بَرنامج سياحي القاهرة ٤ أيام', 'ar')).toBe('برنامج-سياحي-القاهرة-4-أيام');
  });
  it('cuts long slugs at a word', () => {
    const slug = slugify('word '.repeat(40), 'en');
    expect(slug.length).toBeLessThanOrEqual(80);
    expect(slug.endsWith('-')).toBe(false);
  });
  it('validates', () => {
    expect(isValidSlug('cairo-day-tours')).toBe(true);
    expect(isValidSlug('Cairo Tours')).toBe(false);
    expect(isValidSlug('a--b')).toBe(false);
    expect(isValidSlug('')).toBe(false);
  });
});

describe('routes', () => {
  it('builds every path under its section with no trailing slash', () => {
    expect(pathFor('en', { type: 'home' })).toBe('/en');
    expect(pathFor('ar', { type: 'historyIndex' })).toBe('/ar/history');
    expect(pathFor('en', { type: 'packages' })).toBe('/en/packages');
    expect(pathFor('en', { type: 'mapIndex' })).toBe('/en/map');
    expect(pathFor('ar', { type: 'mapTheme', slug: 'القاهرة-الإسلامية' })).toBe('/ar/map/القاهرة-الإسلامية');
    expect(() => pathFor('en', { type: 'destination', destination: 'map' })).toThrow(/reserved/);
    expect(pathFor('en', { type: 'itinerariesIndex' })).toBe('/en/itineraries');
    expect(pathFor('ar', { type: 'search' })).toBe('/ar/search');
    expect(NOINDEX_ROUTE_TYPES).toContain('search');
    expect(pathFor('ar', { type: 'itinerary', slug: 'يومان-في-القاهرة' })).toBe('/ar/itineraries/يومان-في-القاهرة');
    expect(() => pathFor('en', { type: 'destination', destination: 'itineraries' })).toThrow(/reserved/);
    expect(pathFor('en', { type: 'category', destination: 'cairo', category: 'pyramids-tours' })).toBe(
      '/en/cairo/pyramids-tours',
    );
    expect(pathFor('de', { type: 'tour', slug: 'kairo-ab-hurghada' })).toBe('/de/tours/kairo-ab-hurghada');
    expect(pathFor('ar', { type: 'historyArticle', slug: 'كليوباترا' })).toBe('/ar/history/كليوباترا');
  });
  it('refuses a reserved word or a bad slug as destination', () => {
    expect(() => pathFor('en', { type: 'destination', destination: 'tours' })).toThrow(/reserved/);
    expect(() => pathFor('en', { type: 'destination', destination: 'en' })).toThrow(/reserved/);
    expect(() => pathFor('en', { type: 'tour', slug: 'Bad Slug' })).toThrow(/Invalid/);
  });
  it('percent-encodes Arabic in absolute URLs', () => {
    expect(absoluteUrl(`${BASE}/`, '/ar/history/كليوباترا')).toBe(
      `${BASE}/ar/history/%D9%83%D9%84%D9%8A%D9%88%D8%A8%D8%A7%D8%AA%D8%B1%D8%A7`,
    );
  });
});

describe('alternates', () => {
  const both = [
    { section: 'en' as const, path: '/en/tours/a' },
    { section: 'ar' as const, path: '/ar/tours/b' },
  ];
  it('lists published translations and x-default', () => {
    expect(buildAlternates(BASE, both, LAUNCH).languages).toEqual({
      en: `${BASE}/en/tours/a`,
      ar: `${BASE}/ar/tours/b`,
      'x-default': `${BASE}/en/tours/a`,
    });
  });
  it('gives none to a one-section page and ignores disabled sections', () => {
    expect(buildAlternates(BASE, [both[0]!], LAUNCH).languages).toEqual({});
    const withGerman = [...both, { section: 'de' as const, path: '/de/tours/c' }];
    expect(Object.keys(buildAlternates(BASE, withGerman, LAUNCH).languages)).toEqual(['en', 'ar', 'x-default']);
  });
  it('uses ar-EG for the Egypt section and falls back when English is missing', () => {
    const arabicOnly = [
      { section: 'eg' as const, path: '/eg/tours/x' },
      { section: 'ar' as const, path: '/ar/tours/y' },
    ];
    expect(buildAlternates(BASE, arabicOnly, ALL).languages).toEqual({
      ar: `${BASE}/ar/tours/y`,
      'ar-EG': `${BASE}/eg/tours/x`,
      'x-default': `${BASE}/ar/tours/y`,
    });
  });
});

describe('sitemap', () => {
  it('writes one entry per translation with alternates and only real dates', () => {
    const entries = sitemapEntries(
      BASE,
      [
        {
          translations: [
            { section: 'en', path: '/en/tours/a' },
            { section: 'ar', path: '/ar/tours/b' },
          ],
          lastModified: '2026-12-01T10:00:00Z',
        },
        { translations: [{ section: 'en', path: '/en/about' }], lastModified: 'not a date' },
      ],
      LAUNCH,
    );
    expect(entries).toHaveLength(3);
    expect(entries[0]?.lastmod).toBe('2026-12-01T10:00:00.000Z');
    expect(entries[2]?.lastmod).toBeUndefined();
    const xml = renderUrlset(entries);
    expect(xml).toContain('<xhtml:link rel="alternate" hreflang="x-default"');
    expect(xml.match(/<url>/g)).toHaveLength(3);
  });
});

describe('robots and llms', () => {
  it('closes a non-production site completely', () => {
    expect(buildRobotsTxt({ baseUrl: BASE, indexable: false })).toBe('User-agent: *\nDisallow: /\n');
  });
  it('blocks private areas and names the sitemap', () => {
    const txt = buildRobotsTxt({ baseUrl: `${BASE}/`, indexable: true });
    expect(txt).toContain('Disallow: /dashboard');
    expect(txt).toContain('Disallow: /*/booking/');
    expect(txt).toContain(`Sitemap: ${BASE}/sitemap.xml`);
  });
  it('renders llms.txt and skips empty groups', () => {
    const txt = buildLlmsTxt({
      name: 'Siyaha',
      summary: 'Private tours\nin Cairo.',
      groups: [
        { title: 'Tours', links: [{ title: 'Pyramids', url: `${BASE}/en/tours/a`, note: 'private, 8 hours' }] },
        { title: 'Empty', links: [] },
      ],
    });
    expect(txt).toContain('> Private tours in Cairo.');
    expect(txt).toContain(`- [Pyramids](${BASE}/en/tours/a): private, 8 hours`);
    expect(txt).not.toContain('Empty');
  });
});

describe('section choice', () => {
  it('never moves a deep link that has a section', () => {
    expect(chooseSection({ pathname: '/en/tours/a', acceptLanguage: 'ar', cookie: 'ar', enabled: LAUNCH })).toEqual({
      action: 'none',
      section: 'en',
    });
  });
  it('sends / to the saved choice, then the browser language, temporarily', () => {
    expect(chooseSection({ pathname: '/', cookie: 'ar', acceptLanguage: 'en', enabled: LAUNCH })).toEqual({
      action: 'redirect',
      to: '/ar',
      status: 307,
    });
    expect(chooseSection({ pathname: '/', acceptLanguage: 'ar-SA,ar;q=0.9,en;q=0.8', enabled: LAUNCH })).toEqual({
      action: 'redirect',
      to: '/ar',
      status: 307,
    });
  });
  it('moves an old link with no section for good, keeping the query', () => {
    expect(chooseSection({ pathname: '/tours/a', search: '?x=1', enabled: LAUNCH })).toEqual({
      action: 'redirect',
      to: '/en/tours/a?x=1',
      status: 308,
    });
  });
  it('falls back from a disabled section', () => {
    expect(chooseSection({ pathname: '/de/tours/a', enabled: LAUNCH })).toEqual({
      action: 'redirect',
      to: '/en/tours/a',
      status: 308,
    });
    expect(negotiateSection('de-DE,de;q=0.9', LAUNCH)).toBe('en');
    expect(negotiateSection('de-DE,de;q=0.9', ALL)).toBe('de');
  });
  it('sends Egyptian Arabic to the Egypt section only when it is open', () => {
    expect(negotiateSection('ar-EG', LAUNCH)).toBe('ar');
    expect(negotiateSection('ar-EG', ALL)).toBe('eg');
  });
  it('redirects www to the bare host', () => {
    expect(canonicalHostRedirect('www.example.test', 'example.test', '/en?a=1')).toBe('https://example.test/en?a=1');
    expect(canonicalHostRedirect('example.test', 'example.test', '/en')).toBeNull();
  });
});

describe('structured data', () => {
  const unpricedTour = {
    name: 'Pyramids tour',
    description: 'A day at Giza.',
    url: `${BASE}/en/tours/a`,
    images: [`${BASE}/a.jpg`],
    currency: 'USD',
    organizationId: `${BASE}#organization`,
  };
  const tour = { ...unpricedTour, fromPriceMinor: 8500 };
  it('writes the price from minor units and no rating without reviews', () => {
    const graph = tourGraph({ ...tour, rating: { value: 5, count: 0 } })['@graph'] as Record<string, unknown>[];
    const product = graph[0] as { offers: { price: string }; aggregateRating?: unknown };
    expect(product.offers.price).toBe('85.00');
    expect(product.aggregateRating).toBeUndefined();
  });
  it('writes no offer until a real price exists', () => {
    const graph = tourGraph(unpricedTour)['@graph'] as Record<string, unknown>[];
    expect(graph.map((node) => node['@type'])).toEqual(['TouristTrip']);
  });
  it('writes a rating when real reviews exist', () => {
    const graph = tourGraph({ ...tour, rating: { value: 4.84, count: 12 } })['@graph'] as Record<string, unknown>[];
    expect((graph[0] as { aggregateRating: unknown }).aggregateRating).toEqual({
      '@type': 'AggregateRating',
      ratingValue: 4.8,
      reviewCount: 12,
    });
  });
  it('returns no FAQ markup for an empty list and escapes script-closing text', () => {
    expect(faqPage([])).toBeNull();
    expect(serializeJsonLd({ a: '</script>' })).not.toContain('</script>');
  });
});

describe('item list', () => {
  it('numbers entries from one and is null when empty', () => {
    const list = itemList('Tours', [
      { name: 'A', url: 'https://example.test/en/tours/a' },
      { name: 'B', url: 'https://example.test/en/tours/b' },
    ]);
    expect(list).toMatchObject({ '@type': 'ItemList', numberOfItems: 2 });
    expect((list as { itemListElement: { position: number }[] }).itemListElement.map((item) => item.position)).toEqual([
      1, 2,
    ]);
    expect(itemList('Tours', [])).toBeNull();
  });
});

describe('IndexNow', () => {
  it('dedupes, drops other hosts and returns null when empty', () => {
    const payload = buildIndexNowPayload(BASE, 'k', [`${BASE}/en`, `${BASE}/en`, 'https://other.test/x', 'nope']);
    expect(payload?.urlList).toEqual([`${BASE}/en`]);
    expect(payload?.keyLocation).toBe(`${BASE}/indexnow-key.txt`);
    expect(buildIndexNowPayload(BASE, 'k', ['https://other.test/x'])).toBeNull();
  });
});

describe('opportunities', () => {
  const brand = /siyaha|سياحة/i;
  const current = { clicks: 4, impressions: 400, ctr: 0.01, position: 8 };
  it('scores nothing under the demand floor and more for striking distance', () => {
    expect(
      scoreOpportunity({ current: { ...current, impressions: 3 }, previous: { impressions: 3 }, hasPage: false }),
    ).toBe(0);
    const near = scoreOpportunity({ current, previous: { impressions: 300 }, hasPage: true });
    const far = scoreOpportunity({
      current: { ...current, position: 60 },
      previous: { impressions: 300 },
      hasPage: true,
    });
    expect(near).toBeGreaterThan(far);
  });
  it('recommends by situation', () => {
    expect(recommend({ query: 'siyaha tours', current, hasPage: false, brandPattern: brand }).reason).toBe(
      'brand_query',
    );
    expect(recommend({ query: 'cairo tour', current, hasPage: true, brandPattern: brand }).recommendation).toBe(
      'refresh',
    );
    expect(
      recommend({ query: 'cairo tour', current, hasPage: false, rankingPage: `${BASE}/en/cairo`, brandPattern: brand })
        .values,
    ).toMatchObject({ path: '/en/cairo' });
    expect(
      recommend({ query: 'saqqara tour', current: { ...current, position: 35 }, hasPage: false, brandPattern: brand })
        .recommendation,
    ).toBe('create');
  });
  it('folds rows per query and detects decay', () => {
    const rows = aggregateRows([
      { keys: ['q', '/a'], clicks: 1, impressions: 10, position: 4 },
      { keys: ['q', '/b'], clicks: 3, impressions: 30, position: 8 },
    ]);
    expect(rows[0]).toMatchObject({ query: 'q', page: '/b', metrics: { clicks: 4, impressions: 40, position: 7 } });
    expect(isDecaying({ clicks: 20 }, { clicks: 13 })).toBe(true);
    expect(isDecaying({ clicks: 5 }, { clicks: 0 })).toBe(false);
  });
});

describe('page audit', () => {
  const good: PageFacts = {
    url: `${BASE}/en/guide/is-cairo-safe`,
    title: 'Is Cairo Safe for Tourists? What to Know',
    description:
      'A plain answer on safety in Cairo for visitors: areas, transport, common scams and how a private guide changes the day.',
    h1Count: 1,
    canonical: `${BASE}/en/guide/is-cairo-safe`,
    hreflang: {},
    ownHreflang: 'en',
    wordCount: 1400,
    imagesWithoutAlt: 0,
    internalLinksOut: 6,
    internalLinksIn: 3,
    requiresCallToAction: true,
    hasCallToAction: true,
    targetKeyword: 'is cairo safe',
    minWords: 800,
  };
  it('passes a healthy page', () => {
    expect(auditPage(good)).toEqual([]);
  });
  it('blocks publishing an article with no call to action, an orphan, or a wrong canonical', () => {
    const issues = auditPage({ ...good, hasCallToAction: false, internalLinksIn: 0, canonical: `${BASE}/en` });
    expect(issues.map((i) => i.code)).toEqual(
      expect.arrayContaining(['no_call_to_action', 'orphan_page', 'canonical_mismatch']),
    );
    expect(blocksPublishing(issues)).toBe(true);
  });
  it('finds hreflang that is not returned', () => {
    const arabic = `${BASE}/ar/guide/x`;
    const issues = auditPage({
      ...good,
      hreflang: { en: good.url, ar: arabic, 'x-default': good.url },
      alternatesOf: { [arabic]: { ar: arabic } },
    });
    expect(issues).toContainEqual({ code: 'hreflang_not_reciprocal', level: 'error', value: arabic });
  });
  it('finds two pages claiming one keyword', () => {
    expect(
      keywordConflicts([
        { keyword: 'Cairo Tours', url: '/en/cairo' },
        { keyword: 'cairo  tours', url: '/en/tours/x' },
        { keyword: 'saqqara tour', url: '/en/tours/y' },
      ]),
    ).toEqual([{ keyword: 'cairo tours', urls: ['/en/cairo', '/en/tours/x'] }]);
  });
});

describe('article structured data', () => {
  const base = {
    headline: 'A title',
    description: 'A description',
    url: 'https://example.com/en/history/a',
    language: 'en',
    publishedAt: '2026-12-22',
    organizationId: 'https://example.com#organization',
  };

  it('credits the organisation when no person is named, and a person when one is', () => {
    expect(article(base).author).toEqual({ '@id': base.organizationId });
    expect(article({ ...base, authorName: 'Mona Adel' }).author).toEqual({ '@type': 'Person', name: 'Mona Adel' });
  });

  it('lists the sources as citations only when there are some', () => {
    expect(article(base)).not.toHaveProperty('citation');
    const cited = article({ ...base, citations: [{ name: 'UNESCO', url: 'https://whc.unesco.org/en/list/89' }] });
    expect(cited.citation).toEqual([
      { '@type': 'CreativeWork', name: 'UNESCO', url: 'https://whc.unesco.org/en/list/89' },
    ]);
  });
});

describe('tourist trip structured data', () => {
  const base = {
    name: 'Two days',
    description: 'A plan',
    url: 'https://example.com/en/itineraries/two',
    organizationId: 'https://example.com#organization',
  };

  it('lists the days in order and states no price', () => {
    const trip = touristTrip({
      ...base,
      days: [
        { name: 'Giza', url: 'https://example.com/en/tours/giza' },
        { name: 'Old city', url: 'https://example.com/en/tours/old' },
      ],
    });
    expect(trip?.['@type']).toBe('TouristTrip');
    expect(JSON.stringify(trip)).not.toMatch(/offers|price/i);
    const itinerary = trip?.itinerary as { itemListElement: { position: number; name: string }[] };
    expect(itinerary.itemListElement.map((item) => [item.position, item.name])).toEqual([
      [1, 'Giza'],
      [2, 'Old city'],
    ]);
  });

  it('is left out when the plan has no days', () => {
    expect(touristTrip({ ...base, days: [] })).toBeNull();
  });
});

describe('organisation and site structured data', () => {
  const organizationId = 'https://example.com#organization';

  it('uses one organisation identifier whatever the section', () => {
    const agency = travelAgency({
      id: organizationId,
      name: 'Brand',
      url: 'https://example.com/ar',
      logoUrl: 'https://example.com/l.svg',
    });
    expect(agency['@id']).toBe(organizationId);
  });

  it('describes the site in its language and points at the organisation', () => {
    const site = webSite({ name: 'Brand', url: 'https://example.com/en', language: 'en', organizationId });
    expect(site).toMatchObject({ '@type': 'WebSite', inLanguage: 'en', publisher: { '@id': organizationId } });
  });
});

describe('article checks', () => {
  const text = (over: object = {}) => ({
    title: 'How the pyramids of Giza were built',
    description: 'What we know about how the pyramids of Giza were built, from the quarries to the last casing stone.',
    answer: Array(45).fill('word').join(' ') + ' pyramids of Giza built',
    focusKeyword: 'pyramids of Giza built',
    sections: [{ heading: 'One', paragraphs: [`[[tour:giza|see it]] ${Array(120).fill('word').join(' ')}`] }],
    sources: [{ url: 'https://example.org/a' }],
    faq: [{}],
    ...over,
  });
  const codes = (over: object = {}, article: object = {}) =>
    checkArticle({ kind: 'history', primaryTourId: 't', topicIds: ['x'], texts: { en: text(over) }, ...article })
      .filter((issue) => issue.level === 'error')
      .map((issue) => issue.code);

  it('lets a complete article through and blocks one without a tour, sources or an answer', () => {
    expect(codes()).toEqual([]);
    expect(codes({ sources: [], answer: '' }, { primaryTourId: '' })).toEqual([
      'tour_missing',
      'answer_missing',
      'sources_missing',
    ]);
    expect(codes({ sources: [{ url: 'http://not-secure.org' }] })).toEqual(['source_not_link']);
  });

  it('points at a number only the figure has', () => {
    const figures = [
      {
        type: 'stats',
        items: [
          { value: '146', label: 'metres' },
          { value: '2560', label: 'BC' },
        ],
      },
    ];
    const sections = [{ heading: 'One', paragraphs: ['It was 146 metres high.'], figures }];
    expect(figureNumbersNotInText({ answer: '', sections })).toEqual(['2560']);
  });

  it('knows when two titles answer the same search', () => {
    expect(sameTopic('The history of the Cairo Citadel', 'Cairo citadel history')).toBe(true);
    expect(sameTopic('أفضل وقت لزيارة الأهرامات', 'الوقت الافضل لزيارة الاهرامات')).toBe(true);
    expect(sameTopic('Cairo in 2 days', 'Cairo in 4 days')).toBe(false);
  });
});

import { generateKeyPairSync } from 'node:crypto';
import pino from 'pino';
import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { buildApp, type AppDeps } from '../src/app';
import { memoryContent } from '../src/entrypoints/memory-content';
import { readContentConfig } from '../src/infra/content-config';
import { seal, unseal } from '../src/infra/seal';
import { MemorySchedulesRepository } from '../src/modules/availability';
import { MemoryBookingsRepository } from '../src/modules/bookings';
import { MemoryAttractionsRepository, MemoryToursRepository } from '../src/modules/catalog';
import { MemoryListingsRepository } from '../src/modules/integrations';
import { MemoryLeadsRepository } from '../src/modules/leads';
import { MemoryMeasureStore } from '../src/modules/measure';
import { MemoryNotesRepository } from '../src/modules/notes';
import { MemoryPaymentsRepository, readPaymentsConfig } from '../src/modules/payments';
import { MemoryQuestionsRepository } from '../src/modules/questions';
import { MemoryReviewsRepository } from '../src/modules/reviews';
import { competingPages, decayingPages } from '../src/modules/seo/search-report';
import { pagesToCheck } from '../src/modules/seo/index-check';
import { MemorySettingsRepository } from '../src/modules/settings';
import type { AiClient } from '../src/modules/writer';
import { geminiClient } from '../src/modules/writer';
import { inventedNumbers } from '../src/modules/writer/facts';

const TOKEN = 'test-token-that-is-long-enough-000000';
const auth = { Authorization: `Bearer ${TOKEN}` };
const SITE = 'https://site.test';

const build = (overrides: Partial<AppDeps> = {}) =>
  buildApp({
    logger: pino({ level: 'silent' }),
    adminToken: TOKEN,
    webOrigin: SITE,
    notes: new MemoryNotesRepository(),
    listings: new MemoryListingsRepository(),
    bookings: new MemoryBookingsRepository(),
    tours: new MemoryToursRepository(),
    attractions: new MemoryAttractionsRepository(),
    leads: new MemoryLeadsRepository(),
    measure: new MemoryMeasureStore(),
    settings: new MemorySettingsRepository(),
    schedules: new MemorySchedulesRepository(),
    payments: new MemoryPaymentsRepository(),
    reviews: new MemoryReviewsRepository(),
    questions: new MemoryQuestionsRepository(),
    paymentsConfig: readPaymentsConfig({}, { webOrigin: SITE, apiPublicUrl: 'http://localhost:5000' }),
    providerStatuses: [],
    assistantModel: null,
    ...memoryContent(SITE),
    ...overrides,
  });

type App = ReturnType<typeof build>;
const get = (app: App, path: string) => request(app).get(`/api/admin${path}`).set(auth);
const post = (app: App, path: string, body: object = {}) => request(app).post(`/api/admin${path}`).set(auth).send(body);

/** Asks until the background work is over. */
const settled = async (app: App, path: string, over: (body: never) => boolean) => {
  for (let tries = 0; tries < 200; tries += 1) {
    const { body } = await get(app, path);
    if (over(body as never)) return body;
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
  throw new Error(`${path} never finished`);
};
const idle = (body: { task: { running: boolean; finishedAt: string | null } }) =>
  !body.task.running && body.task.finishedAt !== null;

const json = (value: unknown, status = 200) => new Response(JSON.stringify(value), { status });
const SCOPE = 'https://www.googleapis.com/auth/webmasters';
const OAUTH = {
  GOOGLE_OAUTH_CLIENT_ID: 'client',
  GOOGLE_OAUTH_CLIENT_SECRET: 'client-secret',
  SECRETS_KEY: 'a-long-random-key-for-tests',
  SEARCH_CONSOLE_PROPERTY: 'sc-domain:site.test',
};

const page = (title: string, extra = '') =>
  `<html lang="en"><head><title>${title}</title><meta name="description" content="${'d'.repeat(100)}"/>` +
  `<link rel="canonical" href="${SITE}/en/one"/></head><body><main><h1>${title}</h1>${extra}</main></body></html>`;

/** Google and our own site, pretending. Every address that is not known fails the test loudly. */
const world = (options: { permission?: string; refresh?: boolean } = {}) => {
  const seen: { url: string; body: string }[] = [];
  const answers: [RegExp, (body: string) => Response][] = [
    [
      /oauth2\.googleapis\.com\/token/,
      () =>
        json({
          access_token: 'access',
          expires_in: 3600,
          scope: SCOPE,
          ...(options.refresh === false ? {} : { refresh_token: 'refresh-token-value' }),
        }),
    ],
    [/webmasters\/v3\/sites\/[^/]+$/, () => json({ permissionLevel: options.permission ?? 'siteOwner' })],
    [/searchAnalytics\/query/, (body) => json({ rows: rowsFor(JSON.parse(body) as { dimensions: string[] }) })],
    [
      /index:inspect/,
      (body) =>
        json({
          inspectionResult: {
            indexStatusResult: {
              verdict: body.includes('/en/one') ? 'PASS' : 'NEUTRAL',
              coverageState: 'Crawled, not indexed',
            },
          },
        }),
    ],
    [
      /\/sitemap\.xml$/,
      () =>
        new Response(`<sitemapindex><sitemap><loc>https://real.test/sitemaps/en.xml</loc></sitemap></sitemapindex>`),
    ],
    [
      /\/sitemaps\/en\.xml$/,
      () => new Response(`<urlset><url><loc>${SITE}/en/one</loc></url><url><loc>${SITE}/en/two</loc></url></urlset>`),
    ],
    [/\/en\/one$/, () => new Response(page('A title that is long enough to pass', '<a href="/en/two">two</a>'))],
    [/\/en\/two$/, () => new Response(page('Short', '<h1>again</h1><img src="x">'))],
  ];
  const fetch = async (url: string, init: RequestInit) => {
    const body = String(init.body ?? '');
    seen.push({ url, body });
    const answer = answers.find(([pattern]) => pattern.test(url));
    if (!answer) throw new Error(`Unexpected request: ${url}`);
    return answer[1](body);
  };
  return { fetch, seen };
};
const rowsFor = ({ dimensions }: { dimensions: string[] }) => {
  const numbers = { clicks: 5, impressions: 400, ctr: 0.0125, position: 8 };
  if (dimensions.length === 0) return [{ ...numbers }];
  if (dimensions[0] === 'date') return [{ keys: ['2026-12-01'], ...numbers }];
  return [
    { keys: ['cairo citadel history', `${SITE}/en/one`], ...numbers },
    { keys: ['siyaha tours', `${SITE}/en/one`], ...numbers },
  ];
};

const connect = async (app: App) => {
  const { body } = await post(app, '/seo/google/start').expect(200);
  const state = new URL(body.url).searchParams.get('state') ?? '';
  return post(app, '/seo/google/finish', { state, code: 'one-time-code' });
};

describe('sealing', () => {
  it('opens only with the same key and only when unchanged', () => {
    const sealed = seal('key', 'secret');
    expect(sealed).not.toContain('secret');
    expect(unseal('key', sealed)).toBe('secret');
    expect(unseal('other', sealed)).toBeNull();
    expect(unseal('key', `${sealed.slice(0, -2)}xx`)).toBeNull();
  });
});

describe('connecting Search Console', () => {
  it('says which settings are missing, by name only', async () => {
    const app = build();
    const { body } = await get(app, '/seo/connection').expect(200);
    expect(body).toMatchObject({ connected: false, missing: Object.keys(OAUTH).sort((a, b) => order(a) - order(b)) });
    expect((await post(app, '/seo/google/start').expect(409)).body.error.code).toBe('google_not_configured');
    expect((await post(app, '/seo/search').expect(409)).body.error.code).toBe('search_console_not_connected');
  });

  it('keeps the sign-in sealed, never shows it, and uses a state only once', async () => {
    const content = memoryContent(SITE, OAUTH);
    const app = build({ ...content, contentHttp: world().fetch });
    const { body: started } = await post(app, '/seo/google/start');
    const state = new URL(started.url).searchParams.get('state') ?? '';
    expect(started.url).toContain(encodeURIComponent(`${SITE}/dashboard/google`));
    const done = await post(app, '/seo/google/finish', { state, code: 'one-time-code' }).expect(200);
    expect(done.body.connected).toBe(true);
    expect(JSON.stringify([done.body, await content.seo.read('connection')])).not.toMatch(
      /refresh-token|client-secret/,
    );
    expect((await post(app, '/seo/google/finish', { state, code: 'one-time-code' })).body.error.code).toBe(
      'google_expired',
    );
  });

  it('refuses an account that does not own the site, and a sign-in Google gave nothing to keep for', async () => {
    const strangers = build({
      ...memoryContent(SITE, OAUTH),
      contentHttp: world({ permission: 'siteUnverifiedUser' }).fetch,
    });
    expect((await connect(strangers)).body.error.code).toBe('google_not_owner');
    const forgetful = build({ ...memoryContent(SITE, OAUTH), contentHttp: world({ refresh: false }).fetch });
    expect((await connect(forgetful)).body.error.code).toBe('google_no_refresh_token');
    expect((await get(forgetful, '/seo/connection')).body.connected).toBe(false);
  });

  it('also works with a service account', async () => {
    const { privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
    const account = {
      client_email: 'a@b.iam.gserviceaccount.com',
      private_key: privateKey.export({ type: 'pkcs8', format: 'pem' }),
    };
    const env = {
      SEARCH_CONSOLE_PROPERTY: 'sc-domain:site.test',
      GOOGLE_SERVICE_ACCOUNT_JSON: JSON.stringify(account),
    };
    const app = build({ ...memoryContent(SITE, env), contentHttp: world().fetch });
    await post(app, '/seo/search').expect(202);
    expect((await settled(app, '/seo/search', idle)).task.error).toBeNull();
  });
});
const order = (name: string) =>
  ['GOOGLE_OAUTH_CLIENT_ID', 'GOOGLE_OAUTH_CLIENT_SECRET', 'SECRETS_KEY', 'SEARCH_CONSOLE_PROPERTY'].indexOf(name);

describe('SEO reports', () => {
  it('scores searches, knows our own name, and saves the report', async () => {
    const app = build({ ...memoryContent(SITE, OAUTH), contentHttp: world().fetch });
    await connect(app);
    await post(app, '/seo/search').expect(202);
    const { report, task } = await settled(app, '/seo/search', idle);
    expect(task.error).toBeNull();
    expect(report.current).toMatchObject({ clicks: 5, impressions: 400 });
    const advice = Object.fromEntries(
      report.opportunities.map((o: { query: string; advice: { recommendation: string } }) => [
        o.query,
        o.advice.recommendation,
      ]),
    );
    expect(advice).toEqual({ 'cairo citadel history': 'improve', 'siyaha tours': 'monitor' });
  });

  it('records which pages Google has indexed', async () => {
    const app = build({ ...memoryContent(SITE, OAUTH), contentHttp: world().fetch });
    await connect(app);
    await post(app, '/seo/index').expect(202);
    const { report } = await settled(app, '/seo/index', idle);
    expect(report.pages.map((p: { verdict: string }) => p.verdict)).toEqual(['PASS', 'NEUTRAL']);
  });

  it('audits our own pages only, whatever host the sitemap names', async () => {
    const { fetch, seen } = world();
    const app = build({ contentHttp: fetch });
    await post(app, '/seo/audit').expect(202);
    const { report, task } = await settled(app, '/seo/audit', idle);
    expect(task.error).toBeNull();
    expect(new Set(seen.map(({ url }) => new URL(url).host))).toEqual(new Set(['site.test']));
    const two = report.found.find((p: { url: string }) => p.url.endsWith('/en/two'));
    const codes = two.issues.map((i: { code: string }) => i.code);
    expect(codes).toEqual(
      expect.arrayContaining(['title_short', 'h1_multiple', 'canonical_mismatch', 'images_without_alt']),
    );
  });

  it('says once that the whole site is closed to search engines, not on every page', async () => {
    const closed = '<html lang="en"><head><title>A page</title><meta name="robots" content="noindex"></head></html>';
    const contentHttp: ReturnType<typeof world>['fetch'] = (url) =>
      Promise.resolve(
        String(url).endsWith('.xml')
          ? new Response(`<urlset><url><loc>${SITE}/en/one</loc></url><url><loc>${SITE}/en/two</loc></url></urlset>`)
          : new Response(closed),
      );
    const app = build({ contentHttp });
    await post(app, '/seo/audit').expect(202);
    const { report } = await settled(app, '/seo/audit', idle);
    expect(report.closed).toBe(true);
    expect(JSON.stringify(report.found)).not.toContain('noindex_in_sitemap');
  });

  it('finds pages that lost their clicks and pages that compete, one language at a time', () => {
    const row = (query: string, path: string, clicks: number) => ({
      keys: [query, `${SITE}${path}`] as const,
      clicks,
      impressions: 100,
      position: 5,
    });
    expect(decayingPages([row('a', '/en/x', 4)], [row('a', '/en/x', 20), row('b', '/en/y', 3)], SITE)).toEqual([
      { url: `${SITE}/en/x`, before: 20, after: 4, dropPercent: -80, topQuery: 'a' },
    ]);
    const found = competingPages([row('a', '/en/x', 1), row('a', '/en/y', 9), row('a', '/ar/z', 9)]);
    expect(found).toHaveLength(1);
    expect(found[0]?.pages[0]?.url).toBe(`${SITE}/en/y`);
  });

  it('asks about new pages first, then pages not indexed, and leaves fresh indexed ones alone', () => {
    const now = Date.parse('2026-12-23T00:00:00Z');
    const known = (url: string, verdict: string, checkedAt: string) => ({
      url,
      verdict,
      coverage: '',
      lastCrawl: null,
      checkedAt,
    });
    const records = [
      known('ok', 'PASS', '2026-12-22T00:00:00Z'),
      known('old', 'PASS', '2026-12-01T00:00:00Z'),
      known('bad', 'FAIL', '2026-12-22T00:00:00Z'),
    ];
    expect(pagesToCheck(['ok', 'old', 'bad', 'new'], records, now)).toEqual(['new', 'bad', 'old']);
  });
});

const usage = { inputTokens: 1000, outputTokens: 1000 };
const LINK = 'https://vertexaisearch.cloud.google.com/r/';
const claims = Array.from({ length: 10 }, (_, i) => ({
  text: `Fact ${i}: the wall was begun in 1176.`,
  urls: [`${LINK}${i}`],
}));

/** A model that behaves, except for what a test changes. */
const model = (section: string[] = ['The wall was begun in 1176.']): { ai: AiClient; prompts: string[] } => {
  const prompts: string[] = [];
  const answer = (prompt: string): unknown => {
    if (prompt.includes('Return lines:'))
      return { lines: (JSON.parse(prompt.slice(prompt.lastIndexOf('\n\n') + 2)) as string[]).map((l) => `ترجمة ${l}`) };
    if (prompt.includes('Plan an article')) {
      const part = (heading: string) => ({ heading, points: ['p'], factIds: [1, 2] });
      return {
        title: 'The Citadel wall and who built it',
        description: 'About the wall.',
        slug: 'citadel-wall',
        answer: 'It was begun in 1176.',
        sections: [part('One'), part('Two'), part('Three')],
        faqQuestions: ['Can I go in?'],
      };
    }
    if (prompt.includes('Answer these questions'))
      return {
        faq: [
          { question: 'Can I go in?', answer: 'Yes.' },
          { question: 'When?', answer: 'In 1999.' },
        ],
      };
    if (prompt.includes('Choose one figure'))
      return { kind: 'stats', title: 'Numbers', items: ['a', 'b', 'c'].map((second) => ({ first: '1176', second })) };
    return { paragraphs: [section.length > 1 ? section.shift() : section[0]], factIds: [1] };
  };
  return {
    prompts,
    ai: {
      json: async ({ prompt }) => {
        prompts.push(prompt);
        return { data: answer(prompt), model: 'gemini-3.8-flash', usage };
      },
      research: async () => ({ claims, titles: { [`${LINK}0`]: 'unesco.org' }, model: 'gemini-3.8-flash', usage }),
    },
  };
};
/** Google's search links lead to real pages, except one that leads to a social network. */
const pages = async (url: string) =>
  new Response(null, {
    status: 302,
    headers: { location: url.endsWith('/9') ? 'https://www.facebook.com/x' : `https://source.test/${url.at(-1)}` },
  });

const order1 = {
  type: 'write',
  ref: 'citadel-wall',
  kind: 'history',
  section: 'en',
  subject: 'Who built the Citadel wall',
};
const over = (body: { jobs: { status: string }[] }) => ['done', 'failed'].includes(body.jobs[0]?.status ?? '');

describe('writing with AI', () => {
  const writer = (ai: AiClient, extra: Partial<AppDeps> = {}) =>
    build({ ...memoryContent(SITE), ai, contentHttp: pages, ...extra });

  it('says so when no key is set', async () => {
    expect((await post(build(), '/writer/jobs', order1).expect(503)).body.error.code).toBe('ai_not_configured');
  });

  it('writes a draft from sourced facts, never a published page', async () => {
    const app = writer(model().ai);
    await post(app, '/writer/jobs', order1).expect(202);
    const { jobs, budget } = await settled(app, '/writer', over);
    expect(jobs[0]).toMatchObject({ status: 'done', warnings: [], error: null });
    expect(budget.spentCents).toBeGreaterThan(0);
    const { body } = await get(app, `/content/articles/${jobs[0].articleId}`).expect(200);
    expect(body.article.status).toBe('draft');
    const { en } = body.article.texts;
    expect(en.sections).toHaveLength(3);
    expect(en.sources[0]).toEqual({ label: 'unesco.org', url: 'https://source.test/0' });
    expect(JSON.stringify(en)).not.toMatch(/facebook|vertexaisearch/);
    // The answer with a year no fact gives was left out.
    expect(en.faq).toHaveLength(1);
    expect((await request(app).get('/api/public/articles')).body.items).toEqual([]);
  });

  it('sends back a section with an invented number, and warns when it stays', async () => {
    const fixed = model(['Built in 1300.', 'Built in 1176.']);
    const app = writer(fixed.ai);
    await post(app, '/writer/jobs', order1);
    expect((await settled(app, '/writer', over)).jobs[0].warnings).toEqual([]);
    expect(fixed.prompts.some((prompt) => prompt.includes('(1300)'))).toBe(true);
    const stubborn = writer(model(['Built in 1300.']).ai);
    await post(stubborn, '/writer/jobs', order1);
    const { jobs } = await settled(stubborn, '/writer', over);
    expect(jobs[0].warnings[0]).toEqual({ code: 'number_without_source', where: 'One', value: '1300' });
  });

  it('stops before spending when the budget is gone or the search is already answered', async () => {
    const broke = writer(model().ai, { contentConfig: readContentConfig({ AI_MONTHLY_BUDGET_CENTS: '0' }, SITE) });
    expect((await post(broke, '/writer/jobs', order1).expect(409)).body.error.code).toBe('ai_budget_spent');
    const app = writer(model().ai);
    await post(app, '/writer/jobs', order1);
    await settled(app, '/writer', over);
    const twin = await post(app, '/writer/jobs', {
      ...order1,
      ref: 'another',
      subject: 'The Citadel wall and who built it',
    }).expect(409);
    expect(twin.body.error.code).toBe('keyword_taken');
  });

  it('gives up when the search finds too little to stand on', async () => {
    const thin = {
      ...model().ai,
      research: async () => ({ claims: claims.slice(0, 3), titles: {}, model: 'm', usage }),
    };
    const app = writer(thin);
    await post(app, '/writer/jobs', order1);
    expect((await settled(app, '/writer', over)).jobs[0]).toMatchObject({
      status: 'failed',
      error: 'ai_bad_answer',
      articleId: null,
    });
  });

  it('translates into a new language, keeps the sources and the links, and not on a live article', async () => {
    const app = writer(model().ai);
    await post(app, '/writer/jobs', order1);
    const { jobs } = await settled(app, '/writer', over);
    const id = jobs[0].articleId;
    await post(app, '/writer/jobs', { type: 'translate', articleId: id, from: 'en', to: 'ar' }).expect(202);
    const after = await settled(app, '/writer', over);
    expect(after.jobs[0]).toMatchObject({ status: 'done', warnings: [] });
    const { body } = await get(app, `/content/articles/${id}`);
    expect(body.article.texts.ar.title).toContain('ترجمة');
    expect(body.article.texts.ar.sources).toEqual(body.article.texts.en.sources);
    expect(body.article.texts.ar.sections[1].figures[0].type).toBe('stats');
    const twice = await post(app, '/writer/jobs', { type: 'translate', articleId: id, from: 'en', to: 'ar' }).expect(
      409,
    );
    expect(twice.body.error.code).toBe('already_translated');
  });

  it('reads Arabic digits and link codes correctly when looking for invented numbers', () => {
    expect(inventedNumbers('بدأ البناء عام ١١٧٦ على مساحة 1,200 متر', 'begun in 1176, 1200 m')).toEqual([]);
    expect(inventedNumbers('See [[itinerary:cairo-22-days|two days]] in 1999', '')).toEqual(['1999']);
  });
});

describe('the Gemini client', () => {
  const options = (fetch: (url: string) => Promise<Response>) => ({
    apiKey: 'k',
    models: ['one', 'two'],
    fetch,
    sleep: async () => undefined,
  });
  it('ties each sentence to its pages, and moves to the next model when one is gone', async () => {
    const asked: string[] = [];
    const client = geminiClient(
      options(async (url) => {
        asked.push(url);
        if (url.includes('/one:')) return new Response('', { status: 404 });
        return json({
          candidates: [
            {
              content: { parts: [{ text: 'x' }] },
              groundingMetadata: {
                groundingChunks: [{ web: { uri: 'https://a.test', title: 'A' } }],
                groundingSupports: [
                  { segment: { text: '* Begun in 1176.' }, groundingChunkIndices: [0] },
                  { segment: { text: 'No page.' } },
                ],
              },
            },
          ],
        });
      }),
    );
    const answer = await client.research('q');
    expect(answer).toMatchObject({ model: 'two', claims: [{ text: 'Begun in 1176.', urls: ['https://a.test'] }] });
    expect(asked).toHaveLength(2);
  });
  it('stops at once on a refused key and never puts the key in the error', async () => {
    const client = geminiClient({ ...options(async () => new Response('', { status: 403 })), apiKey: 'very-secret' });
    const error = (await client.json({ prompt: 'q', schema: {} }).catch((e: Error) => e)) as Error;
    expect(error).toMatchObject({ code: 'ai_key_refused' });
    expect(error.message).not.toContain('very-secret');
  });
});

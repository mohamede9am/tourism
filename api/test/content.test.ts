import pino from 'pino';
import sharp from 'sharp';
import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';
import { buildApp, type AppDeps } from '../src/app';
import { memoryContent } from '../src/entrypoints/memory-content';
import { readContentConfig } from '../src/infra/content-config';
import { MemorySchedulesRepository } from '../src/modules/availability';
import { MemoryBookingsRepository } from '../src/modules/bookings';
import { MemoryAttractionsRepository, MemoryToursRepository } from '../src/modules/catalog';
import { MemoryListingsRepository } from '../src/modules/integrations';
import { MemoryLeadsRepository } from '../src/modules/leads';
import { MemoryMeasureStore } from '../src/modules/measure';
import { MemoryNotesRepository } from '../src/modules/notes';
import { MemoryPaymentsRepository, providerStatuses, readPaymentsConfig } from '../src/modules/payments';
import { MemoryQuestionsRepository } from '../src/modules/questions';
import { MemoryReviewsRepository } from '../src/modules/reviews';
import { MemorySettingsRepository } from '../src/modules/settings';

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
    providerStatuses: providerStatuses({}),
    assistantModel: null,
    ...memoryContent(SITE),
    ...overrides,
  });

let app: ReturnType<typeof buildApp>;
beforeEach(() => {
  app = build();
});

const send = (method: 'post' | 'patch' | 'get' | 'delete', path: string, body?: object) => {
  const call = request(app)[method](`/api/admin${path}`).set(auth);
  return body ? call.send(body) : call;
};

const text = (slug = 'cairo-citadel-history') => ({
  slug,
  title: 'The history of the Cairo Citadel, told in order',
  description: 'Who built the Cairo Citadel, how it grew, and what a visitor can still see of it today.',
  answer: 'Saladin began the Citadel in 1176 to guard Cairo.',
  focusKeyword: 'Cairo Citadel history',
  sections: [{ heading: 'Who built it?', paragraphs: ['Saladin began it in 1176, see [[tour:old-city|the tour]].'] }],
  sources: [{ label: 'UNESCO', url: 'https://whc.unesco.org/en/list/89' }],
  faq: [{ question: 'Can I go in?', answer: 'Yes, with a ticket.' }],
});
const article = (overrides: object = {}) => ({
  ref: 'citadel-history',
  kind: 'history',
  primaryTourId: 'old-city',
  topicIds: ['islamic-cairo'],
  texts: { en: text() },
  ...overrides,
});

describe('who may enter', () => {
  it('refuses every content route without the token', async () => {
    for (const path of ['content/articles', 'media', 'redirects', 'packages', 'seo/connection', 'writer', 'publishing'])
      await request(app).get(`/api/admin/${path}`).expect(401);
    await request(app).post('/api/admin/media').set('Content-Type', 'image/png').send(Buffer.from('x')).expect(401);
  });
});

describe('articles', () => {
  it('saves an unfinished draft and says what it still needs', async () => {
    const bare = { slug: 'x', title: 'Only a title' };
    const res = await send('post', '/content/articles', article({ primaryTourId: '', texts: { en: bare } })).expect(
      201,
    );
    expect(res.body.article.status).toBe('draft');
    const errors = res.body.issues
      .filter((i: { level: string }) => i.level === 'error')
      .map((i: { code: string }) => i.code);
    expect(errors).toEqual([
      'tour_missing',
      'description_missing',
      'answer_missing',
      'sections_missing',
      'sources_missing',
    ]);
  });

  it('refuses to publish without a tour or a source, and publishes once both are there', async () => {
    const body = article({ primaryTourId: '', texts: { en: { ...text(), sources: [] } } });
    const { body: created } = await send('post', '/content/articles', body).expect(201);
    const refused = await send('patch', `/content/articles/${created.article.id}`, { status: 'published' }).expect(422);
    expect(refused.body.error.code).toBe('article_not_ready');
    expect(refused.body.error.details.map((i: { code: string }) => i.code)).toEqual([
      'tour_missing',
      'sources_missing',
    ]);
    const fixed = await send('patch', `/content/articles/${created.article.id}`, article({ status: 'published' }));
    expect(fixed.status).toBe(200);
    expect(fixed.body.article.publishedAt).toBeTruthy();
    // A published article cannot be saved back into a state that could not have been published.
    await send('patch', `/content/articles/${created.article.id}`, { primaryTourId: '' }).expect(422);
  });

  it('shows the site only what is published, without the team’s own fields', async () => {
    await send('post', '/content/articles', article({ status: 'published', reviewAt: '2027-03-01' })).expect(201);
    await send('post', '/content/articles', article({ ref: 'draft-one', texts: { en: text('draft-one') } })).expect(
      201,
    );
    const { body } = await request(app).get('/api/public/articles').expect(200);
    expect(body.items.map((i: { ref: string }) => i.ref)).toEqual(['citadel-history']);
    expect(body.items[0]).not.toHaveProperty('reviewAt');
    expect(body.items[0]).not.toHaveProperty('status');
  });

  it('keeps an old address working when a published slug changes, in one hop, and back again', async () => {
    const { body } = await send('post', '/content/articles', article({ status: 'published' }));
    const { id } = body.article;
    const rename = (slug: string) =>
      send('patch', `/content/articles/${id}`, { texts: { en: text(slug) } }).expect(200);
    await rename('second-name');
    await rename('third-name');
    const now = await request(app).get('/api/public/redirects').expect(200);
    expect(now.body.items).toEqual({
      '/en/history/cairo-citadel-history': '/en/history/third-name',
      '/en/history/second-name': '/en/history/third-name',
    });
    await rename('cairo-citadel-history');
    const back = await request(app).get('/api/public/redirects').expect(200);
    expect(back.body.items).not.toHaveProperty('/en/history/cairo-citadel-history');
    expect(back.body.items['/en/history/third-name']).toBe('/en/history/cairo-citadel-history');
  });

  it('moves the "updated" date only when the words change', async () => {
    const old = '2026-01-01T00:00:00.000Z';
    const { body } = await send('post', '/content/articles', article({ contentUpdatedAt: old }));
    const same = await send('patch', `/content/articles/${body.article.id}`, {
      topicIds: ['x'],
      texts: { en: text() },
    });
    expect(same.body.article.contentUpdatedAt).toBe(old);
    const words = { en: { ...text(), answer: 'Another answer.' } };
    const changed = await send('patch', `/content/articles/${body.article.id}`, { texts: words });
    expect(changed.body.article.contentUpdatedAt).not.toBe(old);
  });

  it('names the article that already answers the same search', async () => {
    await send('post', '/content/articles', article()).expect(201);
    const twin = {
      ...text('citadel-two'),
      title: 'Another look at the fortress',
      focusKeyword: 'history of the Cairo citadel',
    };
    const res = await send('post', '/content/articles', article({ ref: 'twin', texts: { en: twin } })).expect(201);
    expect(res.body.holders.en.title).toBe(text().title);
  });

  it('refuses a taken code or address, HTML-shaped links to other hosts, and deleting a live page', async () => {
    const { body } = await send('post', '/content/articles', article({ status: 'published' })).expect(201);
    const again = await send('post', '/content/articles', article()).expect(409);
    expect(again.body.error.code).toBe('ref_taken');
    const slug = await send('post', '/content/articles', article({ ref: 'other' })).expect(409);
    expect(slug.body.error.code).toBe('slug_taken');
    await send('post', '/content/articles', article({ ref: 'n', photos: ['https://x.test/a.jpg'] })).expect(400);
    await send('delete', `/content/articles/${body.article.id}`).expect(409);
    await send('patch', `/content/articles/${body.article.id}`, { status: 'archived' }).expect(200);
    const gone = await request(app).get('/api/public/articles/hidden').expect(200);
    expect(gone.body.items).toEqual(['citadel-history']);
    // Its address was public once, so it is kept in the archive.
    await send('delete', `/content/articles/${body.article.id}`).expect(409);
    const draft = await send('post', '/content/articles', article({ ref: 'never', texts: { en: text('n') } })).expect(
      201,
    );
    expect((await request(app).get('/api/public/articles/hidden')).body.items).toEqual(['citadel-history']);
    await send('delete', `/content/articles/${draft.body.article.id}`).expect(204);
  });

  it('takes a long article but keeps the small limit for every other route', async () => {
    const long = { ...text(), sections: [{ heading: 'Long', paragraphs: Array(35).fill('كلمة '.repeat(700).trim()) }] };
    await send('post', '/content/articles', article({ texts: { ar: { ...long, slug: 'مقال-طويل' } } })).expect(201);
    const big = await send('post', '/notes', { title: 'x', body: 'x'.repeat(200_000), category: 'seo' }).expect(413);
    expect(big.body.error.code).toBe('too_large');
  });
});

describe('redirects by hand', () => {
  it('refuses other sites, loops and a page leading to itself, and follows an existing redirect', async () => {
    const add = (from: string, to: string) => send('post', '/redirects', { from, to });
    await add('/en/old', '//evil.test/x').expect(400);
    await add('/en/old', 'https://evil.test').expect(400);
    await add('/old-without-language', '/en/new').expect(400);
    await add('/en/a', '/en/a/').expect(400);
    await add('/en/a', '/en/b').expect(201);
    const loop = await add('/en/b', '/en/a').expect(409);
    expect(loop.body.error.code).toBe('redirect_loop');
    const chained = await add('/en/z', '/en/a').expect(201);
    expect(chained.body.to).toBe('/en/b');
  });
});

describe('photo library', () => {
  const photo = (width: number) =>
    sharp({ create: { width, height: 800, channels: 3, background: '#a17a22' } })
      .withExif({ IFD0: { Copyright: 'secret-camera-data' } })
      .jpeg()
      .toBuffer();
  const upload = (data: Buffer, query = '?altEn=The%20citadel&altAr=القلعة&pages=citadel') =>
    request(app)
      .post(`/api/admin/media${encodeURI(decodeURI(query))}`)
      .set(auth)
      .set('Content-Type', 'image/jpeg')
      .send(data);

  it('stores a photo at four widths as WebP, without the camera’s hidden data', async () => {
    const { body } = await upload(await photo(2000)).expect(201);
    expect(body).toMatchObject({ width: 2000, height: 800, pages: ['citadel'], alt: { ar: 'القلعة' } });
    const file = await request(app).get(`/api/public/media/files/${body.file}-1080.webp`).expect(200);
    const meta = await sharp(file.body).metadata();
    expect(meta).toMatchObject({ width: 1080, format: 'webp' });
    expect(meta.exif).toBeUndefined();
    await send('delete', `/media/${body.id}`).expect(204);
    await request(app).get(`/api/public/media/files/${body.file}-1080.webp`).expect(404);
  });

  it('refuses a small photo, a file that is not a photo, a photo nobody described, and odd file names', async () => {
    expect((await upload(await photo(500)).expect(422)).body.error.code).toBe('photo_small');
    expect((await upload(Buffer.from('<svg onload="x"/>')).expect(422)).body.error.code).toMatch(/^photo_/);
    await upload(await photo(1000), '?altEn=&altAr=').expect(400);
    await request(app).get('/api/public/media/files/..%2f..%2fetc%2fpasswd').expect(404);
  });
});

describe('packages', () => {
  const day = { title: 'A day', description: 'With a guide' };
  const pack = (overrides: object = {}) => ({
    ref: 'cairo-2',
    days: 2,
    nights: 1,
    dayTourIds: ['old-city', null],
    tiers: [{ tier: 'comfort', fromPriceMinor: 30000 }, { tier: 'deluxe' }],
    texts: { en: { slug: 'cairo-2-days', title: 'Cairo in 2 days', itinerary: [day, day] } },
    ...overrides,
  });

  it('keeps the days, the tours and the texts in step', async () => {
    await send('post', '/packages', pack({ dayTourIds: ['old-city'] })).expect(400);
    await send('post', '/packages', pack({ texts: { en: { slug: 'x', title: 'X', itinerary: [day] } } })).expect(400);
    await send('post', '/packages', pack({ tiers: [{ tier: 'comfort' }, { tier: 'comfort' }] })).expect(400);
    await send('post', '/packages', pack({ nights: 3 })).expect(400);
    const { body } = await send('post', '/packages', pack({ status: 'published' })).expect(201);
    await send('patch', `/packages/${body.id}`, { days: 3 }).expect(400);
    const texts = { en: { slug: 'two-days-in-cairo', title: 'Two days', itinerary: [day, day] } };
    await send('patch', `/packages/${body.id}`, { texts }).expect(200);
    const { body: moved } = await request(app).get('/api/public/redirects');
    expect(moved.items).toEqual({ '/en/packages/cairo-2-days': '/en/packages/two-days-in-cairo' });
    const { body: shown } = await request(app).get('/api/public/packages').expect(200);
    expect(shown.items[0]).toMatchObject({ ref: 'cairo-2', dayTourIds: ['old-city', null] });
    await send('patch', `/packages/${body.id}`, { status: 'draft' }).expect(200);
    const { body: hidden } = await request(app).get('/api/public/packages/hidden').expect(200);
    expect(hidden.items).toEqual(['cairo-2']);
  });
});

describe('publishing', () => {
  it('says what is waiting, calls the host once, and starts counting again', async () => {
    const calls: string[] = [];
    const env = { DEPLOY_HOOK_URL: 'https://host.test/hook/secret' };
    app = build({
      contentConfig: readContentConfig(env, SITE),
      contentHttp: async (url) => {
        calls.push(url);
        return new Response('ok');
      },
    });
    await send('post', '/content/articles', article({ status: 'published' })).expect(201);
    const before = await send('get', '/publishing').expect(200);
    expect(before.body).toMatchObject({ configured: true, lastPublishedAt: null, changes: { articles: 1 } });
    expect(JSON.stringify(before.body)).not.toContain('secret');
    const after = await send('post', '/publishing').expect(202);
    expect(calls).toEqual([env.DEPLOY_HOOK_URL]);
    expect(after.body.changes.articles).toBe(0);
  });
  it('explains itself when there is no host yet', async () => {
    expect((await send('post', '/publishing').expect(409)).body.error.code).toBe('publishing_not_configured');
  });
});

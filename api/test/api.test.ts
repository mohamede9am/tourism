import pino from 'pino';
import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';
import { buildApp, type AppDeps } from '../src/app';
import { memoryContent } from '../src/entrypoints/memory-content';
import { loadEnv } from '../src/infra/env';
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
import { DEFAULT_SETTINGS, MemorySettingsRepository } from '../src/modules/settings';
import { rateLimit } from '../src/infra/rate-limit';

const TOKEN = 'test-token-that-is-long-enough-000000';
const auth = { Authorization: `Bearer ${TOKEN}` };

const deps = (overrides: Partial<AppDeps> = {}): AppDeps => ({
  logger: pino({ level: 'silent' }),
  adminToken: TOKEN,
  webOrigin: 'http://localhost:3000',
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
  paymentsConfig: readPaymentsConfig({}, { webOrigin: 'http://localhost:3000', apiPublicUrl: 'http://localhost:5000' }),
  providerStatuses: providerStatuses({}),
  assistantModel: null,
  ...memoryContent('http://localhost:3000'),
  ...overrides,
});

let app: ReturnType<typeof buildApp>;
beforeEach(() => {
  app = buildApp(deps());
});

const booking = {
  customerName: 'Sara Ahmed',
  customerPhone: '+966500000000',
  itemKind: 'tour',
  itemRef: 'pyramids-gem',
  itemTitle: 'Pyramids and Grand Egyptian Museum',
  date: '2027-01-10',
  partySize: 4,
  source: 'whatsapp',
};

describe('environment', () => {
  const base = { MONGO_URL: 'mongodb://localhost:27017/x', ADMIN_TOKEN: TOKEN };
  it('accepts a complete environment and applies defaults', () => {
    expect(loadEnv(base)).toMatchObject({ PORT: 5000, NODE_ENV: 'development' });
  });
  it('refuses a short or weak admin token', () => {
    expect(() => loadEnv({ ...base, ADMIN_TOKEN: 'short' })).toThrow(/ADMIN_TOKEN/);
    expect(() => loadEnv({ ...base, ADMIN_TOKEN: '12345678901234567890123456789012' })).toThrow(/weak/);
  });
});

describe('access', () => {
  it('answers health without a token', async () => {
    await request(app).get('/api/health').expect(200, { status: 'ok' });
  });
  it('refuses every admin route without the right token', async () => {
    await request(app).get('/api/admin/notes').expect(401);
    await request(app).get('/api/admin/bookings').set('Authorization', 'Bearer wrong').expect(401);
    await request(app).post('/api/admin/assistant/ask').send({ question: 'hi there' }).expect(401);
  });
  it('answers unknown routes with a clean 404', async () => {
    const res = await request(app).get('/api/nope').expect(404);
    expect(res.body.error.code).toBe('not_found');
  });
});

describe('notebook', () => {
  it('creates, filters by category and tag, pins first, updates and deletes', async () => {
    const seo = await request(app)
      .post('/api/admin/notes')
      .set(auth)
      .send({ title: 'Target GEM tour page first', category: 'seo', tags: ['GEM'] })
      .expect(201);
    await request(app)
      .post('/api/admin/notes')
      .set(auth)
      .send({ title: 'Ask partner for net rates', category: 'partners' });
    await request(app)
      .post('/api/admin/notes')
      .set(auth)
      .send({ title: 'Pinned idea', category: 'ideas', pinned: true });

    const all = await request(app).get('/api/admin/notes').set(auth).expect(200);
    expect(all.body.total).toBe(3);
    expect(all.body.items[0].title).toBe('Pinned idea');

    const bySeo = await request(app).get('/api/admin/notes?category=seo').set(auth);
    expect(bySeo.body.items.map((n: { title: string }) => n.title)).toEqual(['Target GEM tour page first']);
    const byTag = await request(app).get('/api/admin/notes?tag=gem').set(auth);
    expect(byTag.body.total).toBe(1);
    const bySearch = await request(app).get('/api/admin/notes?search=net%20rates').set(auth);
    expect(bySearch.body.total).toBe(1);

    const updated = await request(app).patch(`/api/admin/notes/${seo.body.id}`).set(auth).send({ body: 'KD 11' });
    expect(updated.body).toMatchObject({ body: 'KD 11', category: 'seo' });
    await request(app).delete(`/api/admin/notes/${seo.body.id}`).set(auth).expect(204);
    await request(app).get(`/api/admin/notes/${seo.body.id}`).set(auth).expect(404);
  });

  it('refuses a note with no title or an unknown category', async () => {
    await request(app).post('/api/admin/notes').set(auth).send({ title: '  ' }).expect(400);
    const res = await request(app)
      .post('/api/admin/notes')
      .set(auth)
      .send({ title: 'x', category: 'nope' })
      .expect(400);
    expect(res.body.error.code).toBe('invalid_input');
  });
});

describe('booking platforms', () => {
  it('tracks listings and summarises them per platform', async () => {
    const live = {
      channel: 'viator',
      itemRef: 'pyramids-gem',
      title: 'Pyramids + GEM',
      status: 'live',
      commissionPercent: 20,
    };
    await request(app).post('/api/admin/integrations/listings').set(auth).send(live).expect(201);
    const draft = await request(app)
      .post('/api/admin/integrations/listings')
      .set(auth)
      .send({ channel: 'getyourguide', itemRef: 'pyramids-gem', title: 'Pyramids + GEM' })
      .expect(201);
    await request(app)
      .patch(`/api/admin/integrations/listings/${draft.body.id}`)
      .set(auth)
      .send({ status: 'submitted' });

    const summary = await request(app).get('/api/admin/integrations/summary').set(auth).expect(200);
    expect(summary.body.summary.viator.live).toBe(1);
    expect(summary.body.summary.getyourguide).toMatchObject({ draft: 0, submitted: 1 });
    expect(summary.body.summary.expedia.live).toBe(0);

    const onlyViator = await request(app).get('/api/admin/integrations/listings?channel=viator').set(auth);
    expect(onlyViator.body.total).toBe(1);
  });

  it('refuses an unknown platform', async () => {
    const bad = { channel: 'airbnb', itemRef: 'x', title: 'x' };
    await request(app).post('/api/admin/integrations/listings').set(auth).send(bad).expect(400);
  });
});

describe('bookings and calendar', () => {
  it('creates a booking with a readable reference', async () => {
    const res = await request(app).post('/api/admin/bookings').set(auth).send(booking).expect(201);
    expect(res.body.reference).toMatch(/^S-[2-9A-HJKMNP-Z]{6}$/);
    expect(res.body.status).toBe('pending');
  });

  it('refuses bad dates, phones and party sizes', async () => {
    const post = (body: object) => request(app).post('/api/admin/bookings').set(auth).send(body);
    await post({ ...booking, date: '10/01/2027' }).expect(400);
    await post({ ...booking, customerPhone: '0100000000' }).expect(400);
    await post({ ...booking, partySize: 0 }).expect(400);
    await post({ ...booking, endDate: '2027-01-05' }).expect(400);
  });

  it('shows each day of a range, spreads a package over its days and leaves cancelled guests out', async () => {
    const post = (body: object) => request(app).post('/api/admin/bookings').set(auth).send(body);
    await post(booking);
    await post({
      ...booking,
      customerName: 'Tom',
      source: 'viator',
      partySize: 2,
      date: '2027-01-10',
      endDate: '2027-01-12',
      itemKind: 'package',
    });
    const cancelled = await post({ ...booking, customerName: 'Lena', source: 'website', date: '2027-01-11' });
    await request(app).patch(`/api/admin/bookings/${cancelled.body.id}`).set(auth).send({ status: 'cancelled' });

    const res = await request(app)
      .get('/api/admin/bookings/calendar?from=2027-01-09&to=2027-01-12')
      .set(auth)
      .expect(200);
    const days = res.body.days as {
      date: string;
      guests: number;
      bookings: unknown[];
      bySource: Record<string, number>;
    }[];
    expect(days.map((d) => d.date)).toEqual(['2027-01-09', '2027-01-10', '2027-01-11', '2027-01-12']);
    expect(days.map((d) => d.guests)).toEqual([0, 6, 2, 2]);
    expect(days[1]?.bySource).toEqual({ whatsapp: 1, viator: 1 });
    expect(days[2]?.bookings).toHaveLength(2);
  });

  it('limits the calendar range', async () => {
    await request(app).get('/api/admin/bookings/calendar?from=2027-01-10&to=2027-01-01').set(auth).expect(400);
    const res = await request(app)
      .get('/api/admin/bookings/calendar?from=2027-01-01&to=2027-06-01')
      .set(auth)
      .expect(400);
    expect(res.body.error.code).toBe('range_too_long');
  });
});

describe('assistant groundwork', () => {
  it('shows what the assistant would know, without customer details and without private notes', async () => {
    await request(app)
      .post('/api/admin/notes')
      .set(auth)
      .send({ title: 'Cancellation policy', body: 'Free until 24 hours before.' });
    await request(app)
      .post('/api/admin/notes')
      .set(auth)
      .send({ title: 'Private', body: 'secret', shareWithAssistant: false });
    const soon = new Date(Date.now() + 3 * 86_400_000).toISOString().slice(0, 10);
    await request(app)
      .post('/api/admin/bookings')
      .set(auth)
      .send({ ...booking, date: soon });

    const res = await request(app).get('/api/admin/assistant/knowledge').set(auth).expect(200);
    const text = JSON.stringify(res.body);
    expect(res.body.configured).toBe(false);
    expect(text).toContain('Free until 24 hours before.');
    expect(text).not.toContain('secret');
    expect(text).toContain('4 guests');
    expect(text).not.toContain('Sara');
    expect(text).not.toContain('966500000000');
  });

  it('says plainly that no model is connected, and answers once one is', async () => {
    const ask = { question: 'What is our cancellation policy?' };
    const off = await request(app).post('/api/admin/assistant/ask').set(auth).send(ask).expect(503);
    expect(off.body.error.code).toBe('assistant_not_configured');

    const withModel = buildApp(deps({ assistantModel: { answer: async (q, k) => `${q} | ${k.length} sections` } }));
    const on = await request(withModel).post('/api/admin/assistant/ask').set(auth).send(ask).expect(200);
    expect(on.body.answer).toBe('What is our cancellation policy? | 3 sections');
  });
});

describe('tour catalogue', () => {
  const tour = {
    ref: 'pyramids-gem',
    durationHours: 8,
    guideLanguages: ['en', 'ar'],
    texts: {
      en: {
        slug: 'giza-pyramids-private-tour',
        title: 'Giza Pyramids private tour',
        itinerary: [
          { time: '08:00', kind: 'pickup', name: 'Hotel pickup' },
          { time: '08:45', minutes: 150, attractionId: 'giza-pyramids', name: 'Giza Pyramids' },
        ],
      },
    },
  };
  const post = (body: object) => request(app).post('/api/admin/catalog/tours').set(auth).send(body);

  it('creates a draft with defaults, then lists, edits, publishes and deletes it', async () => {
    const created = await post(tour).expect(201);
    expect(created.body).toMatchObject({ status: 'draft', categoryIds: [], ref: 'pyramids-gem' });
    expect(created.body.fromPriceMinor).toBeUndefined();
    expect(created.body.texts.en.itinerary[1]).toMatchObject({ kind: 'visit', minutes: 150 });

    const id = created.body.id as string;
    const patched = await request(app)
      .patch(`/api/admin/catalog/tours/${id}`)
      .set(auth)
      .send({ status: 'published', fromPriceMinor: 9500 })
      .expect(200);
    expect(patched.body).toMatchObject({ status: 'published', fromPriceMinor: 9500, durationHours: 8 });

    const drafts = await request(app).get('/api/admin/catalog/tours?status=draft').set(auth).expect(200);
    expect(drafts.body.total).toBe(0);
    const found = await request(app).get('/api/admin/catalog/tours?search=pyramids').set(auth).expect(200);
    expect(found.body.total).toBe(1);

    await request(app).delete(`/api/admin/catalog/tours/${id}`).set(auth).expect(204);
    await request(app).get(`/api/admin/catalog/tours/${id}`).set(auth).expect(404);
  });

  it('refuses a second tour with the same reference or the same slug in a section', async () => {
    await post(tour).expect(201);
    const sameRef = await post({ ...tour, texts: { en: { ...tour.texts.en, slug: 'another-slug' } } }).expect(409);
    expect(sameRef.body.error.code).toBe('ref_taken');
    const sameSlug = await post({ ...tour, ref: 'another-tour' }).expect(409);
    expect(sameSlug.body.error.code).toBe('slug_taken');
    // The same slug in another section is a different page.
    await post({ ...tour, ref: 'arabic-tour', texts: { ar: tour.texts.en } }).expect(201);
  });

  it('refuses bad input: no text, a price that is not whole cents, times out of order, a changed reference', async () => {
    await post({ ...tour, texts: {} }).expect(400);
    await post({ ...tour, fromPriceMinor: 95.5 }).expect(400);
    await post({ ...tour, guideLanguages: [] }).expect(400);
    const backwards = [
      { time: '10:00', name: 'Later' },
      { time: '09:00', name: 'Earlier' },
    ];
    await post({ ...tour, texts: { en: { ...tour.texts.en, itinerary: backwards } } }).expect(400);
    await post({ ...tour, texts: { en: { ...tour.texts.en, slug: 'Has Spaces' } } }).expect(400);

    const created = await post(tour).expect(201);
    const renamed = await request(app)
      .patch(`/api/admin/catalog/tours/${created.body.id as string}`)
      .set(auth)
      .send({ ref: 'new-ref' })
      .expect(200);
    expect(renamed.body.ref).toBe('pyramids-gem');
  });

  it('shows the public site published tours only, without a token and without storage details', async () => {
    const draft = await post(tour).expect(201);
    await post({ ...tour, ref: 'live-tour', status: 'published', texts: { ar: tour.texts.en } }).expect(201);
    const open = await request(app).get('/api/public/tours').expect(200);
    expect(open.body.total).toBe(1);
    expect(open.body.items[0]).toMatchObject({ ref: 'live-tour', destinationId: 'cairo' });
    expect(open.body.items[0]).not.toHaveProperty('id');
    expect(open.body.items[0]).not.toHaveProperty('status');
    await request(app).post('/api/public/tours').send(tour).expect(404);
    expect(draft.body.status).toBe('draft');
  });
});

describe('places', () => {
  const place = {
    ref: 'cairo-citadel',
    latitude: 30.0299,
    longitude: 31.2611,
    themeIds: ['islamic'],
    sources: [{ label: 'UNESCO: Historic Cairo', url: 'https://whc.unesco.org/en/list/89' }],
    texts: { en: { slug: 'cairo-citadel', name: 'Cairo Citadel', title: 'Cairo Citadel: visitor guide' } },
  };
  const post = (body: object) => request(app).post('/api/admin/catalog/attractions').set(auth).send(body);

  it('creates a place with its point and sources, edits it and lists it', async () => {
    const created = await post(place).expect(201);
    expect(created.body).toMatchObject({ status: 'draft', latitude: 30.0299, themeIds: ['islamic'] });
    const id = created.body.id as string;
    const patched = await request(app)
      .patch(`/api/admin/catalog/attractions/${id}`)
      .set(auth)
      .send({ status: 'published', themeIds: ['islamic', 'museums'] })
      .expect(200);
    expect(patched.body).toMatchObject({ status: 'published', longitude: 31.2611 });
    const listed = await request(app).get('/api/admin/catalog/attractions?search=citadel').set(auth).expect(200);
    expect(listed.body.total).toBe(1);
    await request(app).delete(`/api/admin/catalog/attractions/${id}`).set(auth).expect(204);
  });

  it('shows the public site published places only, without storage details', async () => {
    await post(place).expect(201);
    await post({ ...place, ref: 'live-place', status: 'published', texts: { ar: place.texts.en } }).expect(201);
    const open = await request(app).get('/api/public/attractions').expect(200);
    expect(open.body.total).toBe(1);
    expect(open.body.items[0]).toMatchObject({ ref: 'live-place', latitude: 30.0299 });
    expect(open.body.items[0]).not.toHaveProperty('id');
    expect(open.body.items[0]).not.toHaveProperty('status');
  });

  it('refuses half a coordinate, a source that is not https, and a taken reference or slug', async () => {
    await post({ ...place, longitude: undefined }).expect(400);
    await post({ ...place, latitude: 120 }).expect(400);
    await post({ ...place, sources: [{ label: 'x', url: 'http://example.com' }] }).expect(400);
    await post(place).expect(201);
    expect((await post(place).expect(409)).body.error.code).toBe('ref_taken');
    expect((await post({ ...place, ref: 'other' }).expect(409)).body.error.code).toBe('slug_taken');
  });
});

describe('visitor requests', () => {
  const lead = {
    code: 'L-AB12CD',
    kind: 'tour',
    section: 'en',
    subject: 'Giza Pyramids private tour',
    pageRef: 'P-0ABC123',
    date: '2027-02-10',
    adults: 2,
  };
  const send = (body: object) => request(app).post('/api/public/leads').send(body);

  it('records a request without a token, answers with the code only, and records a repeat once', async () => {
    const first = await send(lead).expect(201);
    expect(first.body).toEqual({ code: 'L-AB12CD' });
    await send(lead).expect(201);
    const listed = await request(app).get('/api/admin/leads').set(auth).expect(200);
    expect(listed.body.total).toBe(1);
    expect(listed.body.counts).toMatchObject({ new: 1, booked: 0 });
    expect(listed.body.items[0]).toMatchObject({ status: 'new', children: 0, subject: lead.subject });
  });

  it('lets the team mark a request and filter by status, and keeps the list closed to visitors', async () => {
    await send(lead).expect(201);
    await request(app).get('/api/public/leads').expect(404);
    await request(app).get('/api/admin/leads').expect(401);
    const listed = await request(app).get('/api/admin/leads').set(auth).expect(200);
    const id = listed.body.items[0].id as string;
    const marked = await request(app)
      .patch(`/api/admin/leads/${id}`)
      .set(auth)
      .send({ status: 'booked', staffNote: 'Confirmed on WhatsApp' })
      .expect(200);
    expect(marked.body).toMatchObject({ status: 'booked', staffNote: 'Confirmed on WhatsApp' });
    const fresh = await request(app).get('/api/admin/leads?status=new').set(auth).expect(200);
    expect(fresh.body.total).toBe(0);
  });

  it('refuses malformed requests', async () => {
    await send({ ...lead, code: 'nope' }).expect(400);
    await send({ ...lead, adults: 0 }).expect(400);
    await send({ ...lead, date: '10/02/2027' }).expect(400);
    await send({ ...lead, notes: 'x'.repeat(1001) }).expect(400);
  });
});

describe('site settings', () => {
  const next = {
    ...DEFAULT_SETTINGS,
    brandName: 'Nile Days',
    brandNameAr: 'أيام النيل',
    colors: { ...DEFAULT_SETTINGS.colors, accent: '#0B5FA5' },
    whatsappNumber: '+20 100 000 0000',
    contactEmail: 'hello@example.com',
  };

  it('answers the defaults before anything is saved, to the public too', async () => {
    const res = await request(app).get('/api/public/settings').expect(200);
    expect(res.body).toMatchObject({ brandName: 'Siyaha', updatedAt: null });
  });

  it('saves as a whole, cleans the number and the colour, and shows the result publicly', async () => {
    await request(app).put('/api/admin/settings').set(auth).send(next).expect(200);
    const res = await request(app).get('/api/public/settings').expect(200);
    expect(res.body).toMatchObject({ brandName: 'Nile Days', whatsappNumber: '201000000000' });
    expect(res.body.colors.accent).toBe('#0b5fa5');
    expect(typeof res.body.updatedAt).toBe('string');
  });

  it('refuses a colour that is not a colour, a bad number, and a change without the token', async () => {
    const badColor = { ...next, colors: { ...next.colors, accent: 'teal' } };
    await request(app).put('/api/admin/settings').set(auth).send(badColor).expect(400);
    await request(app)
      .put('/api/admin/settings')
      .set(auth)
      .send({ ...next, whatsappNumber: '123' })
      .expect(400);
    await request(app).put('/api/admin/settings').send(next).expect(401);
  });
});

describe('visitor questions', () => {
  const app = buildApp(deps());
  const ask = (body: Record<string, unknown>) => request(app).post('/api/public/questions').send(body);
  const asked = { section: 'en', question: 'Is it safe to visit Cairo?', answered: false, mode: 'search' };

  it('counts a question asked again instead of storing it twice, however it is typed', async () => {
    await ask(asked).expect(204);
    await ask({ ...asked, question: '  is it safe to visit   cairo ' }).expect(204);
    await ask({ ...asked, question: 'How long is the Giza tour?', answered: true, topPath: '/en/tours/giza' }).expect(
      204,
    );
    const all = await request(app).get('/api/admin/questions').set(auth).expect(200);
    expect(all.body.total).toBe(2);
    expect(all.body.items[0]).toMatchObject({ question: 'is it safe to visit   cairo', count: 2, answered: false });
  });

  it('lists what the site could not answer on its own, and lets the team clear a line', async () => {
    const open = await request(app).get('/api/admin/questions?answered=false').set(auth).expect(200);
    expect(open.body.items).toHaveLength(1);
    await request(app).delete(`/api/admin/questions/${open.body.items[0].id}`).set(auth).expect(204);
    await request(app).delete(`/api/admin/questions/${open.body.items[0].id}`).set(auth).expect(404);
    const left = await request(app).get('/api/admin/questions').set(auth).expect(200);
    expect(left.body.items.map((item: { answered: boolean }) => item.answered)).toEqual([true]);
  });

  it('refuses a malformed report and keeps the list behind the token', async () => {
    await ask({ ...asked, question: 'x' }).expect(400);
    await ask({ ...asked, mode: 'guess' }).expect(400);
    await request(app).get('/api/admin/questions').expect(401);
  });
});

describe('rate limit', () => {
  it('lets the allowed number through, then answers 429 until the window passes', () => {
    let time = 0;
    const limiter = rateLimit({ windowMs: 1000, max: 2, now: () => time });
    const outcomes: (number | undefined)[] = [];
    const hit = () =>
      limiter({ ip: '203.0.113.7' } as never, { set: () => undefined } as never, (error?: unknown) =>
        outcomes.push((error as { status?: number } | undefined)?.status),
      );
    hit();
    hit();
    hit();
    time = 1001;
    hit();
    expect(outcomes).toEqual([undefined, undefined, 429, undefined]);
  });
});

describe('counting what visitors do', () => {
  it('adds up by page and day, and keeps nothing else', async () => {
    const send = (body: object) => request(app).post('/api/public/events').send(body);
    await send({ event: 'view', path: '/en/tours', visitor: 'someone' }).expect(204);
    await send({ event: 'view', path: '/en/tours' }).expect(204);
    await send({ event: 'request_sent', path: '/en/tours' }).expect(204);
    await send({ event: 'view', path: '/en/tours?email=a@b.c' }).expect(400);
    await send({ event: 'view', path: 'https://other.test/' }).expect(400);
    await send({ event: 'purchase', path: '/en' }).expect(400);
    await request(app).get('/api/admin/measure?from=2026-01-01&to=2026-01-02').expect(401);
    const day = new Date().toISOString().slice(0, 10);
    const { body } = await request(app)
      .get(`/api/admin/measure?from=${day}&to=${day}`)
      .set('Authorization', `Bearer ${TOKEN}`)
      .expect(200);
    expect(body.items).toEqual([
      { path: '/en/tours', counts: { view: 2, book_open: 0, trip_ask: 0, whatsapp: 0, request_sent: 1 } },
    ]);
  });
});

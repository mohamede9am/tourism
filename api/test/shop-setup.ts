import request from 'supertest';
import type { buildApp } from '../src/app';
import { TOKEN } from './deps';

const auth = { Authorization: `Bearer ${TOKEN}` };

export const TOUR = {
  ref: 'pyramids-gem',
  status: 'published',
  durationHours: 8,
  guideLanguages: ['en', 'ar'],
  texts: { en: { slug: 'pyramids-and-museum', title: 'Pyramids and Grand Egyptian Museum tour' } },
};

/** The first level is the price list, so its own addition is nothing. */
export const LEVELS = [
  { id: 'essential', en: 'Essential', ar: 'الأساسي', addPerPersonMinor: 0 },
  { id: 'comfort', en: 'Comfort', ar: 'المريح', addPerPersonMinor: 2000, suggested: true },
];

export const SCHEDULE = {
  enabled: true,
  weekdays: [0, 1, 2, 3, 4, 5, 6],
  partiesPerDay: 1,
  maxPartySize: 6,
  cutoffHours: 12,
  horizonDays: 200,
  startTime: '08:00',
  priceTiers: [
    { upTo: 1, perPersonMinor: 12000 },
    { upTo: 3, perPersonMinor: 8500 },
    { upTo: 6, perPersonMinor: 6000 },
  ],
  childPercent: 50,
  levels: LEVELS,
};

/** A published tour that can be booked, listed on a platform when one is named. */
export const openTour = async (
  app: ReturnType<typeof buildApp>,
  { schedule = {}, listing }: { schedule?: object; listing?: object } = {},
): Promise<string | null> => {
  await request(app).post('/api/admin/catalog/tours').set(auth).send(TOUR).expect(201);
  await request(app)
    .put(`/api/admin/availability/${TOUR.ref}`)
    .set(auth)
    .send({ ...SCHEDULE, ...schedule })
    .expect(200);
  if (!listing) return null;
  const body = { itemRef: TOUR.ref, title: 'Pyramids', status: 'live', connected: true, ...listing };
  return (await request(app).post('/api/admin/integrations/listings').set(auth).send(body).expect(201)).body.id;
};

import { describe, expect, it } from 'vitest';
import { listAttractions } from '../lib/content/repository';
import { daysLeft, planTrip, type TripPlace } from '../lib/trip';
import { tripData } from '../lib/trip-data';
import { buildHref, readTripLink } from '../lib/trip-link';

const data = tripData('en');
const pick = (...ids: string[]): TripPlace[] => data.places.filter((place) => ids.includes(place.id));

describe('planTrip', () => {
  it('keeps every chosen place once, at every pace', () => {
    for (const pace of ['calm', 'balanced', 'full'] as const) {
      const planned = planTrip(data.places, pace).flatMap((day) => day.placeIds);
      expect([...planned].sort()).toEqual(data.places.map((place) => place.id).sort());
    }
  });

  it('puts the plateau and the museum beside it in one day, and in two at a calm pace', () => {
    const giza = pick('giza-pyramids', 'sphinx', 'gem');
    expect(planTrip(giza, 'balanced')).toHaveLength(1);
    expect(planTrip(giza, 'calm').map((day) => day.placeIds)).toEqual([['giza-pyramids', 'sphinx'], ['gem']]);
  });

  it('lets the old city and a museum on the same bank share a day, but never Giza', () => {
    expect(planTrip(pick('citadel', 'nmec'), 'balanced')).toHaveLength(1);
    expect(planTrip(pick('citadel', 'giza-pyramids'), 'full')).toHaveLength(2);
  });

  it('gives Alexandria a day of its own', () => {
    const days = planTrip(pick('sphinx', 'alexandria'), 'full');
    expect(days.map((day) => day.wholeDay)).toEqual([false, true]);
  });

  it('needs no more days at a fuller pace', () => {
    const count = (pace: 'calm' | 'balanced' | 'full') => planTrip(data.places, pace).length;
    expect(count('full')).toBeLessThanOrEqual(count('balanced'));
    expect(count('balanced')).toBeLessThanOrEqual(count('calm'));
  });
});

describe('daysLeft', () => {
  it('asks for nothing when no length was chosen', () => {
    expect(daysLeft(null, 4)).toEqual({ free: 0, short: 0 });
    expect(daysLeft(7, 4)).toEqual({ free: 3, short: 0 });
    expect(daysLeft(2, 4)).toEqual({ free: 0, short: 2 });
  });
});

describe('tripData', () => {
  it('offers only places with a page and a time taken from our tours', () => {
    const known = new Set(listAttractions('en').map((place) => place.id));
    for (const place of data.places) {
      if (place.wholeDay) continue;
      expect(known.has(place.id)).toBe(true);
      expect(place.minutes).toBeGreaterThan(0);
    }
    expect(tripData('ar').places.map((place) => place.id)).toEqual(data.places.map((place) => place.id));
  });
});

describe('a link into the builder', () => {
  const offered = data.places.map((place) => place.id);

  it('carries its places there', () => {
    const href = buildHref('/en', ['citadel', 'gem']);
    expect(href).toBe('/en?places=citadel,gem#build');
    expect(readTripLink('places=citadel,gem&days=9', offered)).toEqual({ placeIds: ['citadel', 'gem'], stay: 9 });
  });

  it('ignores what the builder does not offer', () => {
    expect(readTripLink('places=atlantis,gem&days=400', offered)).toEqual({ placeIds: ['gem'], stay: null });
    expect(readTripLink('', offered)).toEqual({ placeIds: [], stay: null });
  });
});

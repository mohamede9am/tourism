import { describe, expect, it } from 'vitest';
import { listAttractions } from '../lib/content/repository';
import { nearbySites, tourFor } from '../lib/place-distances';

const all = listAttractions('en');
const place = (id: string) => {
  const found = all.find((item) => item.id === id);
  if (!found) throw new Error(`no place ${id}`);
  return found;
};

describe('the tour a place page offers', () => {
  it('is always there, and says so when it only passes close by', () => {
    expect(all.filter((item) => !tourFor('en', item).tour)).toEqual([]);
    expect(tourFor('en', place('khan-el-khalili'))).toMatchObject({ near: false, tour: { id: 'old-city' } });
    expect(tourFor('en', place('al-hussein-mosque'))).toMatchObject({ near: true, tour: { id: 'old-city' } });
    expect(tourFor('en', place('cairo-tower'))).toMatchObject({ near: true, tour: { id: 'museums-day' } });
  });
});

describe('the sites around a place', () => {
  it('lists the nearest first, each with a distance above zero', () => {
    for (const item of all) {
      const sites = nearbySites('en', item);
      expect(sites.length, item.id).toBeGreaterThan(0);
      expect(sites.every((site) => site.km > 0)).toBe(true);
      expect(sites.map((site) => site.km)).toEqual([...sites.map((site) => site.km)].sort((a, b) => a - b));
    }
  });

  it('never lists the place itself, the site it stands on, or what stands inside it', () => {
    for (const item of all) {
      const ids = nearbySites('en', item).map((site) => site.id);
      expect(ids).not.toContain(item.id);
      if (item.partOf) expect(ids).not.toContain(item.partOf);
      for (const inside of item.holds ?? []) expect(ids).not.toContain(inside);
    }
  });

  it('lists whole sites only, so the three pyramids are not "near" the plateau they stand on', () => {
    const ids = nearbySites('en', place('giza-pyramids')).map((site) => site.id);
    expect(ids.slice(0, 2)).toEqual(['sphinx', 'gem']);
    expect(ids).not.toContain('great-pyramid');
    expect(nearbySites('en', place('hanging-church')).map((site) => site.id)).not.toContain('babylon-fortress');
  });
});

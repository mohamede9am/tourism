import { describe, expect, it } from 'vitest';
import { navigation } from '../lib/navigation';

describe('navigation', () => {
  it('lists every page once, and the same pages in both languages', () => {
    const count = (section: 'en' | 'ar') => navigation(section).map((group) => group.links.length);
    expect(count('ar')).toEqual(count('en'));
    for (const section of ['en', 'ar'] as const) {
      const links = navigation(section).flatMap((group) => group.links);
      expect(new Set(links.map((link) => link.href)).size).toBe(links.length);
      expect(links.every((link) => link.label && link.href.startsWith(`/${section}/`))).toBe(true);
    }
  });
});

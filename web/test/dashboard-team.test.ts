import { describe, expect, it } from 'vitest';
import { NAV_GROUPS, navFor, screenOf } from '../components/dashboard/nav';
import { API_AREAS } from '../lib/dashboard/areas';
import { dashDictionary } from '../lib/dashboard/i18n';
import { ROLES } from '../lib/dashboard/team/types';

const screens = (access: { read: string[]; write: string[] }) =>
  navFor({ access }).flatMap(({ items }) => items.map(({ key }) => key));

describe('the menu', () => {
  it('shows only what a role can use, and no empty group', () => {
    const sales = {
      read: ['notes', 'leads', 'bookings', 'catalog', 'packages'],
      write: ['notes', 'leads', 'bookings'],
    };
    expect(screens(sales)).toEqual(['overview', 'leads', 'calendar', 'day', 'notes']);
    expect(navFor({ access: { read: [], write: [] } }).map(({ key }) => key)).toEqual(['daily']);
  });
  it('opens no screen whose part of the API the proxy would refuse', () => {
    const needs = NAV_GROUPS.flatMap(({ items }) => items.flatMap((item) => Object.values(item.needs ?? {})));
    expect(needs.filter((area) => !API_AREAS.has(area.split('/')[0] ?? ''))).toEqual([]);
  });
  it('asks for a right on every screen but the first', () => {
    const open = NAV_GROUPS.flatMap(({ items }) => items).filter(({ needs }) => !needs);
    expect(open.map(({ key }) => key)).toEqual(['overview']);
  });
  it('finds the screen an address belongs to', () => {
    expect(screenOf('/dashboard/content/abc')?.key).toBe('content');
    expect(screenOf('/dashboard/team')?.key).toBe('team');
    expect(screenOf('/dashboard')?.key).toBe('overview');
  });
  it('has words for every role in both languages', () => {
    for (const locale of ['ar', 'en'] as const)
      for (const role of ROLES) expect(dashDictionary(locale).team.roleHints[role].length).toBeGreaterThan(20);
  });
});

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanCode, rememberCode, savedCode } from '../lib/booking/code';
import { sheetRows, toCsv, toMessage } from '../lib/dashboard/selling/day-sheet';
import { sellingAr } from '../lib/dashboard/selling/i18n';
import type { Booking } from '../lib/dashboard/types';
import { byDay, standingOn } from '../lib/tour-day';

const booking = (change: Partial<Booking> = {}): Booking => ({
  id: '1',
  reference: 'S-AAAAAA',
  customerName: 'Sara Ahmed',
  customerPhone: '+966500000000',
  itemKind: 'tour',
  itemRef: 'giza',
  itemTitle: 'Giza day',
  date: '2027-01-10',
  partySize: 3,
  source: 'website',
  status: 'confirmed',
  notes: '',
  ...change,
});
const online = {
  section: 'ar',
  adults: 2,
  children: 1,
  guideLanguage: 'ar',
  paymentStatus: 'paid' as const,
  holdExpiresAt: '2027-01-01T08:40:00.000Z',
  extras: [{ en: 'Entry tickets', ar: 'تذاكر الدخول' }],
};
const sheet = (bookings: Booking[], locale: 'ar' | 'en' = 'en') =>
  sheetRows({ bookings, starts: new Map([['giza', '08:00']]), locale, now: '2027-01-02T00:00:00.000Z' });

describe('the day sheet', () => {
  it('lists who goes out, earliest first, without cancelled or abandoned bookings', () => {
    const left = { ...online, paymentStatus: 'unpaid' as const };
    const rows = sheet([
      booking({ reference: 'S-PHONE', itemRef: 'other', source: 'phone' }),
      booking({ reference: 'S-SITE', online }),
      booking({ reference: 'S-OFF', status: 'cancelled' }),
      booking({ reference: 'S-LEFT', status: 'pending', online: left }),
      booking({
        reference: 'S-HOLD',
        status: 'pending',
        online: { ...left, holdExpiresAt: '2027-01-02T00:10:00.000Z' },
      }),
    ]);
    expect(rows.map(({ reference, unpaid }) => [reference, unpaid])).toEqual([
      ['S-SITE', false],
      ['S-HOLD', true],
      ['S-PHONE', false],
    ]);
    expect(rows[0]).toMatchObject({ time: '08:00', people: '2 + 1', language: 'Arabic', extras: 'Entry tickets' });
    expect(rows[2]).toMatchObject({ time: '', people: '3', extras: '' });
  });

  it('never lets what a customer typed run as a formula in the file', () => {
    const csv = toCsv(sheet([booking({ customerName: '=HYPERLINK("x")', notes: 'a, "b"' })]), sellingAr.day.columns);
    expect(csv).toContain(`"'=HYPERLINK(""x"")"`);
    expect(csv).toContain('"a, ""b"""');
    expect(csv).toContain(`"'+966500000000"`);
    expect(csv.startsWith('\uFEFF"الوقت"')).toBe(true);
  });

  it('writes a message with only the facts there are', () => {
    const text = toMessage('Sunday', sheet([booking({ online })], 'ar'), sellingAr.day.columns);
    expect(text).toContain('1. 08:00 Giza day\nالاسم: Sara Ahmed\nالعدد: 2 + 1');
    expect(text).toContain('الإضافات: تذاكر الدخول');
    expect(text).not.toContain('ملاحظات');
  });
});

describe('a partner’s code', () => {
  const kept = new Map<string, string>();
  beforeEach(() => {
    kept.clear();
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => kept.get(key) ?? null,
      setItem: (key: string, value: string) => kept.set(key, value),
    });
  });

  it('is kept from the link for thirty days, and nothing else is', () => {
    rememberCode('?code=nile10&x=1', 0);
    expect(savedCode(1000)).toBe('NILE10');
    expect(savedCode(31 * 86_400_000)).toBe('');
    rememberCode('?code=<script>', 0);
    expect(savedCode(1000)).toBe('NILE10');
    expect(cleanCode(' nile10 ')).toBe('NILE10');
  });

  it('is simply absent when the browser keeps nothing', () => {
    vi.stubGlobal('localStorage', undefined);
    rememberCode('?code=NILE10');
    expect(savedCode()).toBe('');
  });
});

describe('tours on a date', () => {
  const answers = [
    { tourRef: 'giza', startTime: '08:00', state: 'available' as const, totalMinor: 17000 },
    { tourRef: 'old-cairo', startTime: '09:00', state: 'full' as const },
  ];
  it('puts what runs first, then what is arranged by message, and leaves out what does not run', () => {
    const tours = [{ id: 'nile' }, { id: 'old-cairo' }, { id: 'giza' }];
    const standing = new Map(tours.map(({ id }) => [id, standingOn(id, id !== 'nile', answers)]));
    expect(byDay(tours, standing).map(({ id }) => id)).toEqual(['giza', 'nile']);
  });
});

import { describe, expect, it } from 'vitest';
import { listArticles } from '../lib/content/repository';
import { parsePeriod } from '../lib/period';
import { axisOf, place, yearLabel } from '../lib/time-line';

describe('periods as written on the page', () => {
  it('reads years and ranges in both eras and both languages', () => {
    expect(parsePeriod('969')).toEqual({ from: 969, to: 969 });
    expect(parsePeriod('1176–1183')).toEqual({ from: 1176, to: 1183 });
    expect(parsePeriod('c. 2551–2528 BC')).toEqual({ from: -2551, to: -2528 });
    expect(parsePeriod('about 2649–2130 BC')).toEqual({ from: -2649, to: -2130 });
    expect(parsePeriod('نحو 2520–2494 ق.م')).toEqual({ from: -2520, to: -2494 });
    expect(parsePeriod('Before 641')).toEqual({ from: 641, to: 641 });
  });

  it('takes the year from a full date and ignores the day', () => {
    expect(parsePeriod('4 November 1922')).toEqual({ from: 1922, to: 1922 });
    expect(parsePeriod('26 نوفمبر 1922')).toEqual({ from: 1922, to: 1922 });
    expect(parsePeriod('November 2025')).toEqual({ from: 2025, to: 2025 });
  });

  it('reads centuries as the hundred years they are', () => {
    expect(parsePeriod('7th century')).toEqual({ from: 601, to: 700 });
    expect(parsePeriod('13th–14th century')).toEqual({ from: 1201, to: 1400 });
    expect(parsePeriod('القرن السابع')).toEqual({ from: 601, to: 700 });
    expect(parsePeriod('القرن الخامس عشر')).toEqual({ from: 1401, to: 1500 });
    expect(parsePeriod('القرن 13–14')).toEqual({ from: 1201, to: 1400 });
    expect(parsePeriod('القرن 16')).toEqual({ from: 1501, to: 1600 });
    expect(parsePeriod('3rd century BC')).toEqual({ from: -300, to: -201 });
  });

  it('places nothing when the words name no year', () => {
    expect(parsePeriod('about 4,700 years ago')).toBeNull();
    expect(parsePeriod('قبل نحو 4700 سنة')).toBeNull();
    expect(parsePeriod('Today')).toBeNull();
    expect(parsePeriod('1183–1176')).toBeNull();
    expect(parsePeriod('4700')).toBeNull();
  });

  it('reads every dated line of every history timeline the same in English and Arabic', () => {
    const spans = (section: 'en' | 'ar') =>
      listArticles(section, 'history').flatMap((article) =>
        article.text.sections.flatMap((part) =>
          (part.figures ?? []).flatMap((figure) =>
            figure.type === 'timeline'
              ? figure.items.map((item) => `${article.id}:${JSON.stringify(parsePeriod(item.period))}`)
              : [],
          ),
        ),
      );
    expect(spans('en').length).toBeGreaterThan(40);
    expect(spans('ar')).toEqual(spans('en'));
    expect(spans('en').filter((line) => line.endsWith(':null'))).toEqual(['from-saqqara-to-giza:null']);
  });
});

describe('a scale of years', () => {
  const words = { before: 'BC', after: 'AD' };

  it('holds every span with room at the ends, and labels round years', () => {
    const axis = axisOf([
      { from: -2551, to: -2528 },
      { from: -2490, to: -2472 },
    ]);
    expect(axis.min).toBeLessThan(-2551);
    expect(axis.max).toBeGreaterThan(-2472);
    expect(axis.ticks).toEqual([-2540, -2520, -2500, -2480]);
    expect(axis.ticks.map((year) => yearLabel(year, axis, words))).toEqual([
      '2540 BC',
      '2520 BC',
      '2500 BC',
      '2480 BC',
    ]);
  });

  it('names the era of later years only when the scale crosses into them', () => {
    const crossing = axisOf([{ from: -1333, to: 2025 }]);
    expect(crossing.ticks.map((year) => yearLabel(year, crossing, words))).toEqual([
      '1000 BC',
      '1 AD',
      '1000 AD',
      '2000 AD',
    ]);
    const later = axisOf([{ from: 876, to: 1363 }]);
    expect(later.ticks.map((year) => yearLabel(year, later, words))).toEqual(['900', '1000', '1100', '1200', '1300']);
  });

  it('places a span by its years: a single year has no width, a longer span covers more', () => {
    const axis = axisOf([{ from: 0, to: 1000 }]);
    const point = place(axis, { from: 500, to: 500 });
    const long = place(axis, { from: 200, to: 800 });
    expect(point.width).toBe(0);
    expect(point.start).toBeCloseTo(50, 0);
    expect(long.width).toBeGreaterThan(50);
    expect(long.start).toBeLessThan(point.start);
  });
});

describe('the history pages on one line of time', () => {
  it('lists every page that dates its story, earliest first, the same in both languages', async () => {
    const { datedArticles } = await import('../lib/history-time');
    const english = datedArticles('en');
    const arabic = datedArticles('ar');
    expect(english.length).toBeGreaterThanOrEqual(10);
    expect(english[0]?.id).toBe('ancient-egypt-in-one-page');
    expect(arabic.map((article) => [article.id, article.spans])).toEqual(
      english.map((article) => [article.id, article.spans]),
    );
    const firsts = english.map((article) => Math.min(...article.spans.map((span) => span.from)));
    expect(firsts).toEqual([...firsts].sort((a, b) => a - b));
    expect(english.every((article) => article.path.startsWith('/en/history/'))).toBe(true);
  });
});

describe('a tour day as stretches of time', () => {
  const stop = (time: string, minutes: number, kind: 'pickup' | 'visit' | 'meal' | 'dropoff') => ({
    time,
    minutes,
    kind,
    name: `${kind} ${time}`,
    description: '',
  });
  const day = [
    stop('09:00', 15, 'pickup'),
    stop('09:30', 150, 'visit'),
    stop('12:15', 60, 'meal'),
    stop('13:30', 120, 'visit'),
    stop('15:45', 15, 'dropoff'),
  ];

  it('adds up the time at the places, at the table and on the road from the programme’s own numbers', async () => {
    const { dayPlan } = await import('../lib/day-plan');
    const plan = dayPlan(day);
    expect(plan).toMatchObject({
      startTime: '09:00',
      endTime: '16:00',
      visitMinutes: 270,
      mealMinutes: 60,
      roadMinutes: 60,
    });
    expect(plan?.parts[1]?.start).toBeCloseTo((30 / 420) * 100, 5);
    expect(plan?.parts[1]?.width).toBeCloseTo((150 / 420) * 100, 5);
    const end = plan?.parts.at(-1);
    expect((end?.start ?? 0) + (end?.width ?? 0)).toBeCloseTo(100, 5);
  });

  it('treats a stop with no length as a moment, and draws nothing when a stop has no time', async () => {
    const { dayPlan } = await import('../lib/day-plan');
    const pickup = { time: '08:00', kind: 'pickup' as const, name: 'Hotel', description: '' };
    const plan = dayPlan([pickup, stop('08:45', 150, 'visit'), { ...pickup, time: '12:00', kind: 'dropoff' as const }]);
    expect(plan).toMatchObject({ startTime: '08:00', endTime: '12:00', visitMinutes: 150, roadMinutes: 90 });
    expect(plan?.parts[0]?.width).toBe(0);
    expect(dayPlan([day[0]!])).toBeNull();
    expect(dayPlan([...day.slice(0, 2), { name: 'x', description: '' }])).toBeNull();
    expect(dayPlan([stop('10:00', 30, 'visit'), stop('09:00', 30, 'visit')])).toBeNull();
  });

  it('writes minutes as hours and minutes', async () => {
    const { hoursAndMinutes } = await import('../lib/day-plan');
    const words = { hour: 'h', minute: 'min' };
    expect(hoursAndMinutes(195, words)).toBe('3 h 15 min');
    expect(hoursAndMinutes(60, words)).toBe('1 h');
    expect(hoursAndMinutes(45, words)).toBe('45 min');
  });
});

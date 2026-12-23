import type { ItineraryStop } from './content/types';

const toMinutes = (time: string): number | undefined => {
  const match = /^(\d{1,2}):(\d{2})$/.exec(time);
  return match ? Number(match[1]) * 60 + Number(match[2]) : undefined;
};

export interface DayPart {
  readonly name: string;
  readonly kind: NonNullable<ItineraryStop['kind']>;
  readonly time: string;
  readonly minutes: number;
  /** Percentages of the whole day, from its first minute. */
  readonly start: number;
  readonly width: number;
}

export interface DayPlan {
  readonly parts: readonly DayPart[];
  readonly startTime: string;
  readonly endTime: string;
  /** Minutes spent at the places the day is for, at the table, and on the road between stops. */
  readonly visitMinutes: number;
  readonly mealMinutes: number;
  readonly roadMinutes: number;
}

const clock = (minutes: number): string =>
  `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

/**
 * The day as stretches of time, from the first stop to the end of the last. Built only from the times and lengths
 * the programme itself gives. A stop with no length is a moment, such as the pickup; a stop with no time cannot be
 * placed, so that programme gets no drawing. What is not spent at a stop is the road between stops.
 */
export const dayPlan = (stops: readonly ItineraryStop[]): DayPlan | null => {
  const timed = stops.map((stop) => ({ stop, at: stop.time ? toMinutes(stop.time) : undefined }));
  const complete = timed.every((item) => item.at !== undefined);
  const [first] = timed;
  const last = timed.at(-1);
  if (!complete || !first || !last || stops.length < 2) return null;
  const begin = first.at ?? 0;
  const end = (last.at ?? 0) + (last.stop.minutes ?? 0);
  const total = end - begin;
  if (total <= 0) return null;
  const parts = timed.map(({ stop, at }) => ({
    name: stop.name,
    kind: stop.kind ?? 'visit',
    time: stop.time ?? '',
    minutes: stop.minutes ?? 0,
    start: (((at ?? 0) - begin) / total) * 100,
    width: ((stop.minutes ?? 0) / total) * 100,
  }));
  const atStops = parts.reduce((sum, part) => sum + part.minutes, 0);
  const spent = (kind: DayPart['kind']) =>
    parts.filter((part) => part.kind === kind).reduce((sum, part) => sum + part.minutes, 0);
  return {
    parts,
    startTime: first.stop.time ?? '',
    endTime: clock(end),
    visitMinutes: spent('visit'),
    mealMinutes: spent('meal'),
    roadMinutes: Math.max(0, total - atStops),
  };
};

/** Minutes as hours and minutes: 195 is 3 h 15 min. */
export const hoursAndMinutes = (minutes: number, words: { hour: string; minute: string }): string => {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return [hours ? `${hours} ${words.hour}` : '', rest ? `${rest} ${words.minute}` : ''].filter(Boolean).join(' ');
};

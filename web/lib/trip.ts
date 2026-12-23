/**
 * How a visitor's own choice of places falls into days. Nothing here fixes an order: a day is a group of places that
 * sit close together, and the visitor takes the days in any order they like.
 */
export type AreaId = 'giza' | 'south' | 'old-city' | 'museums' | 'alexandria';
export type Pace = 'calm' | 'balanced' | 'full';

export interface TripPlace {
  readonly id: string;
  readonly area: AreaId;
  /** Time at the place, as our own tours give it. */
  readonly minutes: number;
  /** A trip that fills a day by itself. */
  readonly wholeDay?: boolean;
}

export interface TripDay {
  readonly areas: readonly AreaId[];
  readonly placeIds: readonly string[];
  readonly minutes: number;
  readonly wholeDay: boolean;
}

/**
 * The most time spent inside places in one day. The middle one is what our own pyramids day holds (150 + 30 + 150
 * minutes), the lower keeps one large site a day with something small beside it, the upper is our fullest day.
 */
export const PACE_MINUTES: Readonly<Record<Pace, number>> = { calm: 200, balanced: 330, full: 390 };

export const MAX_DAYS = 30;

const AREAS: readonly AreaId[] = ['giza', 'south', 'old-city', 'museums', 'alexandria'];
/** Two areas on the same side of the city, so what is left of one can share a day with the other. */
const NEIGHBOURS: readonly (readonly [AreaId, AreaId])[] = [['old-city', 'museums']];

const add = (day: TripDay | undefined, place: TripPlace): TripDay => ({
  areas: day?.areas ?? [place.area],
  placeIds: [...(day?.placeIds ?? []), place.id],
  minutes: (day?.minutes ?? 0) + place.minutes,
  wholeDay: place.wholeDay ?? false,
});

/** Fills days one after another. A place longer than the limit still gets a day of its own. */
const fill = (places: readonly TripPlace[], limit: number): TripDay[] =>
  places.reduce<TripDay[]>((days, place) => {
    const last = days.at(-1);
    const fits = last !== undefined && last.minutes + place.minutes <= limit;
    return fits ? [...days.slice(0, -1), add(last, place)] : [...days, add(undefined, place)];
  }, []);

const shareDay = (days: readonly TripDay[], [first, second]: readonly [AreaId, AreaId], limit: number): TripDay[] => {
  const one = days.filter((day) => day.areas[0] === first).at(-1);
  const other = days.filter((day) => day.areas[0] === second).at(-1);
  if (!one || !other || one.minutes + other.minutes > limit) return [...days];
  const together: TripDay = {
    areas: [first, second],
    placeIds: [...one.placeIds, ...other.placeIds],
    minutes: one.minutes + other.minutes,
    wholeDay: false,
  };
  return days.flatMap((day) => (day === one ? [together] : day === other ? [] : [day]));
};

export const planTrip = (places: readonly TripPlace[], pace: Pace): TripDay[] => {
  const limit = PACE_MINUTES[pace];
  const days = AREAS.flatMap((area) =>
    fill(
      places.filter((place) => place.area === area),
      limit,
    ),
  );
  return NEIGHBOURS.reduce<TripDay[]>((all, pair) => shareDay(all, pair, limit), days);
};

/** What the chosen length means for the plan: days to spare, days short, or neither when no length was chosen. */
export const daysLeft = (stay: number | null, planned: number): { free: number; short: number } => ({
  free: stay === null ? 0 : Math.max(0, stay - planned),
  short: stay === null ? 0 : Math.max(0, planned - stay),
});

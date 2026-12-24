import Link from 'next/link';
import type { BuilderPlace } from '@/lib/trip-data';
import { daysLeft, type TripDay } from '@/lib/trip';
import { daysText, fillIn, hoursText, type TripCopy } from '@/lib/trip-copy';
import { TripMap, dayColour } from './trip-map';

interface TripPlanProps {
  readonly copy: TripCopy;
  readonly places: readonly BuilderPlace[];
  readonly days: readonly TripDay[];
  /** Null while the visitor has not decided how long to stay. */
  readonly stay: number | null;
  readonly askPath: string;
  readonly monthName: string;
  stretch(days: number): void;
}

const hoursOf = (minutes: number): number => Math.round(minutes / 30) / 2;
const areaNames = (day: TripDay, copy: TripCopy): string => day.areas.map((area) => copy.areas[area]).join(copy.and);

/** The plan in words, for the request form: one line for each day, in no particular order. */
export const planText = ({ copy, places, days }: Pick<TripPlanProps, 'copy' | 'places' | 'days'>): string => {
  const names = new Map(places.map((place) => [place.id, place.name]));
  return days
    .map((day) => `${areaNames(day, copy)}: ${day.placeIds.map((id) => names.get(id)).join(copy.comma)}`)
    .join('\n');
};

function Verdict({ copy, days, stay, stretch }: Pick<TripPlanProps, 'copy' | 'days' | 'stay' | 'stretch'>) {
  const { free, short } = daysLeft(stay, days.length);
  const tail = (): string => {
    if (stay === null) return '';
    if (short > 0) return fillIn(copy.short, { stay: daysText(copy, stay) });
    return free > 0 ? fillIn(copy.free, { days: daysText(copy, free) }) : copy.fits;
  };
  return (
    <div aria-live="polite">
      <p className="mt-2 text-xl font-semibold leading-relaxed sm:text-2xl sm:leading-relaxed">
        {fillIn(copy.needs, { days: daysText(copy, days.length) })} <span className="text-[#ffd08a]">{tail()}</span>
      </p>
      {short > 0 && (
        <button type="button" onClick={() => stretch(days.length)} className="trip-chip mt-3">
          {fillIn(copy.stretch, { days: daysText(copy, days.length) })}
        </button>
      )}
    </div>
  );
}

function Day({ copy, day, index, names }: DayProps) {
  return (
    <li className="trip-day" style={{ borderColor: dayColour(index) }}>
      <h4 className="font-semibold" style={{ color: dayColour(index) }}>
        {areaNames(day, copy)}
      </h4>
      <p className="mt-1 leading-relaxed">{day.placeIds.map((id) => names.get(id)).join(copy.comma)}</p>
      <p className="mt-1 text-sm text-[#a9b8bf]">
        {day.wholeDay ? copy.wholeDay : fillIn(copy.inside, { hours: hoursText(copy, hoursOf(day.minutes)) })}
      </p>
    </li>
  );
}

interface DayProps {
  readonly copy: TripCopy;
  readonly day: TripDay;
  readonly index: number;
  readonly names: ReadonlyMap<string, string>;
}

/** What the visitor's choice adds up to, redrawn with every touch: the days, the map, and the way to ask for it. */
export function TripPlan({ copy, places, days, stay, askPath, monthName, stretch }: TripPlanProps) {
  const names = new Map(places.map((place) => [place.id, place.name]));
  const { free } = daysLeft(stay, days.length);
  const query = new URLSearchParams({
    about: copy.subject,
    plan: [planText({ copy, places, days }), monthName].filter(Boolean).join('\n'),
    ...(stay === null ? {} : { days: String(stay) }),
    places: days.flatMap((day) => day.placeIds).join(','),
  });
  return (
    <div id="trip-plan" className="trip-plan">
      <div className="trip-plan-inner">
        <h3 className="text-sm font-medium text-[#a9b8bf]">{copy.plan}</h3>
        {days.length === 0 ? (
          <p className="mt-2 text-xl font-semibold leading-relaxed">{copy.empty}</p>
        ) : (
          <Verdict copy={copy} days={days} stay={stay} stretch={stretch} />
        )}
        <div className="mt-6 grid gap-7 sm:grid-cols-[minmax(0,1fr)_minmax(0,14.5rem)]">
          <div>
            {days.length > 1 && <p className="mb-3 text-sm text-[#a9b8bf]">{copy.anyOrder}</p>}
            <ul className="space-y-3">
              {days.map((day, index) => (
                <Day key={day.placeIds.join()} copy={copy} day={day} index={index} names={names} />
              ))}
              {free > 0 && days.length > 0 && (
                <li className="trip-day trip-free">
                  <h4 className="font-semibold">{fillIn(copy.freeDay, { days: daysText(copy, free) })}</h4>
                  <p className="mt-1 text-sm text-[#a9b8bf]">{copy.freeNote}</p>
                </li>
              )}
            </ul>
          </div>
          <TripMap places={places} days={days} copy={copy} />
        </div>
        {days.length > 0 && (
          <div className="mt-7">
            <Link href={`${askPath}?${query.toString()}#request`} data-measure="trip_ask" className="trip-send">
              {copy.send}
            </Link>
            <p className="mt-3 max-w-prose text-sm leading-relaxed text-[#a9b8bf]">{copy.sendNote}</p>
          </div>
        )}
      </div>
    </div>
  );
}

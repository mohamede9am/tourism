'use client';

import Link from 'next/link';
import { useCallback, useMemo, useState } from 'react';
import { QueryWatch } from '@/components/query-watch';
import type { TripData } from '@/lib/trip-data';
import { planTrip, type Pace } from '@/lib/trip';
import { readTripLink } from '@/lib/trip-link';
import { daysText, type TripCopy } from '@/lib/trip-copy';
import { TripPlaces } from './trip-places';
import { TripPlan } from './trip-plan';
import { PaceChoice, Stay, When } from './trip-stay';
import './trip.css';

/** It opens with a few places chosen, so the plan and the map show what they do before the first touch. */
const FIRST = ['giza-pyramids', 'sphinx', 'gem', 'citadel', 'khan-el-khalili'];

/**
 * The visitor's own trip: any length, any places, any order. Every choice is weighed here in the browser from what
 * the server sent, and what comes out is a request, never a fixed programme.
 */
export function TripBuilder({ data, copy }: { data: TripData; copy: TripCopy }) {
  const [stay, setStay] = useState<number | null>(null);
  const [month, setMonth] = useState<number | null>(null);
  const [pace, setPace] = useState<Pace>('balanced');
  const [chosen, setChosen] = useState<ReadonlySet<string>>(() => new Set(FIRST));
  // A link from a tour or a place page brings its places with it, also when this page is already open.
  const onQuery = useCallback(
    (query: string) => {
      const link = readTripLink(
        query,
        data.places.map((place) => place.id),
      );
      if (link.placeIds.length > 0) setChosen(new Set(link.placeIds));
      if (link.stay !== null) setStay(link.stay);
    },
    [data.places],
  );
  const days = useMemo(
    () =>
      planTrip(
        data.places.filter((place) => chosen.has(place.id)),
        pace,
      ),
    [data.places, chosen, pace],
  );
  const set = (ids: readonly string[], on: boolean): void =>
    setChosen((now) => new Set(on ? [...now, ...ids] : [...now].filter((id) => !ids.includes(id))));

  return (
    <div className="trip">
      <QueryWatch onQuery={onQuery} />
      <div className="trip-choices">
        <Stay copy={copy} stay={stay} setStay={setStay} />
        <section>
          <h3 className="mb-3 text-lg font-semibold">{copy.places}</h3>
          <TripPlaces copy={copy} places={data.places} chosen={chosen} set={set} />
        </section>
        <div className="grid gap-8 sm:grid-cols-2">
          <PaceChoice copy={copy} pace={pace} setPace={setPace} />
          <When copy={copy} months={data.months} month={month} sourceUrl={data.climateUrl} setMonth={setMonth} />
        </div>
      </div>
      <TripPlan
        copy={copy}
        places={data.places}
        days={days}
        stay={stay}
        askPath={data.askPath}
        monthName={month === null ? '' : (data.months[month]?.name ?? '')}
        stretch={setStay}
      />
      {/* On a phone the plan is below the pictures, so what it comes to follows the thumb. */}
      <Link href="#trip-plan" className="trip-bar">
        <span>{copy.plan}</span>
        <b>{days.length === 0 ? '0' : daysText(copy, days.length)}</b>
      </Link>
    </div>
  );
}

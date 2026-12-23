import Link from 'next/link';
import { pathFor, type SectionCode } from '@siyaha/seo-core';
import { buildHref } from '@/lib/trip-link';
import { tripCopy } from '@/lib/trip-copy';
import { tripData } from '@/lib/trip-data';

interface PlaceActionsProps {
  readonly section: SectionCode;
  readonly placeId: string;
}

/** The button in a place's opening that puts it in the visitor's trip. Only for places the builder offers. */
export function PlaceActions({ section, placeId }: PlaceActionsProps) {
  if (!tripData(section).places.some((place) => place.id === placeId)) return null;
  return (
    <div className="page-opening-actions">
      <Link href={buildHref(pathFor(section, { type: 'home' }), [placeId])} className="gold-button">
        {tripCopy(section).addPlace}
      </Link>
    </div>
  );
}

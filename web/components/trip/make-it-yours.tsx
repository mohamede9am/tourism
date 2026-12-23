import Link from 'next/link';
import { pathFor, type SectionCode } from '@siyaha/seo-core';
import { attractionsById } from '@/lib/content/repository';
import { buildHref } from '@/lib/trip-link';
import { tripCopy } from '@/lib/trip-copy';
import { tripData } from '@/lib/trip-data';

/** The way from any tour, plan or place into the trip builder, with its places already in the trip. */
export function MakeItYours({ section, placeIds }: { section: SectionCode; placeIds: readonly string[] }) {
  const copy = tripCopy(section);
  const offered = new Set(tripData(section).places.map((place) => place.id));
  const ids = [...new Set(placeIds)].filter((id) => offered.has(id));
  const names = attractionsById(section, ids).map((place) => place.text.name);
  return (
    <aside data-reveal className="dark-panel mt-12">
      <h2 className="text-2xl font-bold leading-snug sm:text-3xl">{copy.yoursTitle}</h2>
      <p className="mt-3 max-w-prose leading-relaxed text-[#c9d4d9]">
        {names.length > 0 ? copy.yoursText : copy.yoursTextOpen}
      </p>
      {names.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {names.map((name) => (
            <li key={name} className="rounded-full border border-[#ffd08a]/60 px-4 py-1.5 text-sm text-[#ffd08a]">
              {name}
            </li>
          ))}
        </ul>
      )}
      <Link href={buildHref(pathFor(section, { type: 'home' }), ids)} className="gold-button mt-6">
        {copy.yoursOpen}
      </Link>
    </aside>
  );
}

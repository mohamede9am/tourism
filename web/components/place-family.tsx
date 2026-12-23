import Link from 'next/link';
import { pathFor, type SectionCode } from '@siyaha/seo-core';
import { attractionById, partsOf } from '@/lib/content/repository';
import type { Attraction } from '@/lib/content/types';
import { dictionary } from '@/lib/i18n';

const LINK = 'underline underline-offset-4';

/**
 * How a place page ties a monument to the site it stands on: a monument names its site, and a site lists the
 * monuments on it that have pages of their own. Nothing is drawn for a place that is neither.
 */
type Family = Pick<Attraction, 'id' | 'partOf' | 'holds'>;

export function PlaceFamily({ section, place }: { section: SectionCode; place: Family }) {
  const t = dictionary(section);
  const parent = place.partOf ? attractionById(section, place.partOf) : null;
  const parts = partsOf(section, place);
  const href = (slug: string) => pathFor(section, { type: 'attraction', slug });
  return (
    <>
      {parent && (
        <p className="mt-4">
          <span className="text-muted">{t.partOf} </span>
          <Link href={href(parent.text.slug)} className={`${LINK} font-medium`}>
            {parent.text.name}
          </Link>
        </p>
      )}
      {parts.length > 0 && (
        <section className="mt-8">
          <h2 className="text-2xl font-semibold">{t.onThisSite}</h2>
          <ul data-stagger className="mt-3 grid gap-2 sm:grid-cols-2">
            {parts.map((part) => (
              <li key={part.id} className="rounded-2xl border border-line bg-paper px-4 py-3">
                <Link href={href(part.text.slug)} className={`${LINK} font-medium`}>
                  {part.text.name}
                </Link>
                <p className="mt-1 line-clamp-2 text-sm text-muted">{part.text.summary}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

import Link from 'next/link';
import type { CSSProperties } from 'react';
import { pathFor, type SectionCode } from '@siyaha/seo-core';
import { dictionary } from '@/lib/i18n';
import { numberLocale } from '@/lib/language';
import type { NearbySite } from '@/lib/place-distances';

const BAR = 100;

/**
 * The sites around a place: each one a link, with its straight-line distance as a number and as a bar, so the
 * nearest are seen at a glance. It is a figure like the ones in the articles and draws itself the same way.
 */
export function NearbySites({ section, sites }: { section: SectionCode; sites: readonly NearbySite[] }) {
  if (sites.length === 0) return null;
  const t = dictionary(section);
  const farthest = Math.max(...sites.map((site) => site.km));
  const number = new Intl.NumberFormat(numberLocale(section), { maximumFractionDigits: 1 });
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-semibold">{t.nearby}</h2>
      <figure data-figure className="mt-4 rounded-2xl border border-line bg-paper p-5 sm:p-7">
        <figcaption className="mb-5 text-lg font-semibold">{t.nearbyTitle}</figcaption>
        <ul className="space-y-4">
          {sites.map((site, index) => (
            <li key={site.id} className="relative">
              <div className="flex items-baseline justify-between gap-4">
                <Link
                  href={pathFor(section, { type: 'attraction', slug: site.slug })}
                  className="font-medium underline underline-offset-4 after:absolute after:-inset-y-2 after:inset-x-0"
                >
                  {site.name}
                </Link>
                <span className="shrink-0 tabular-nums text-muted">
                  ≈ {number.format(site.km)} {t.unitKm}
                </span>
              </div>
              <svg
                viewBox={`0 0 ${BAR} 4`}
                preserveAspectRatio="none"
                className="mt-2 h-3 w-full rtl:-scale-x-100"
                aria-hidden="true"
              >
                <rect width={BAR} height="4" rx="1" className="fill-line" />
                <rect
                  width={(site.km / farthest) * BAR}
                  height="4"
                  rx="1"
                  className="anim-grow-svg fill-accent"
                  style={{ '--i': index } as CSSProperties}
                />
              </svg>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted">{t.nearbyNote}</p>
      </figure>
    </section>
  );
}

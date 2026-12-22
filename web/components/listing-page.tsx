import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { NOINDEX_ROUTE_TYPES, pathFor, type Route, type SectionCode } from '@siyaha/seo-core';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';
import { pageMetadata } from '@/lib/seo';
import { enabledSections } from '@/lib/site';
import { PageShell } from './page-shell';

export type SectionParams = Promise<{ section: string }>;

export interface ListingCopy {
  readonly name: string;
  readonly title: string;
  readonly intro: string;
}

/** An index page exists in every enabled section, so its translations are the same route everywhere. */
const translations = (route: Route) => enabledSections().map((section) => ({ section, path: pathFor(section, route) }));

export const listingMetadata = async (
  params: SectionParams,
  route: Route,
  copy: (section: SectionCode) => ListingCopy,
): Promise<Metadata> => {
  const section = requireSection((await params).section);
  const text = copy(section);
  return pageMetadata({
    section,
    path: pathFor(section, route),
    title: text.title,
    description: text.intro,
    translations: translations(route),
    index: !NOINDEX_ROUTE_TYPES.includes(route.type),
  });
};

/** The shared frame of every index page: breadcrumbs, one H1, the intro, then whatever list the page passes. */
export function ListingPage(props: { section: SectionCode; route: Route; copy: ListingCopy; children: ReactNode }) {
  const { section, route, copy, children } = props;
  const t = dictionary(section);
  return (
    <PageShell
      section={section}
      translations={translations(route)}
      crumbs={[
        { name: t.home, path: pathFor(section, { type: 'home' }) },
        { name: copy.name, path: pathFor(section, route) },
      ]}
    >
      <h1 className="text-4xl font-semibold">{copy.title}</h1>
      <p className="mt-4 max-w-prose text-lg text-muted">{copy.intro}</p>
      <div className="mt-8">{children}</div>
    </PageShell>
  );
}

export function LinkList({ items }: { items: readonly { key: string; title: string; path: string; note?: string }[] }) {
  return (
    <ul className="divide-y divide-line">
      {items.map((item) => (
        <li key={item.key} className="py-4">
          <Link href={item.path} className="text-lg font-medium underline-offset-4 hover:underline">
            {item.title}
          </Link>
          {item.note && <p className="mt-1 max-w-prose text-muted">{item.note}</p>}
        </li>
      ))}
    </ul>
  );
}

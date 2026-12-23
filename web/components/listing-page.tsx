import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { NOINDEX_ROUTE_TYPES, pathFor, type Route, type SectionCode } from '@siyaha/seo-core';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';
import { backdropOf } from '@/lib/scenes';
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

interface ListingPageProps {
  readonly section: SectionCode;
  readonly route: Route;
  readonly copy: ListingCopy;
  /** Links or facts under the introduction. */
  readonly after?: ReactNode;
  readonly children: ReactNode;
}

/** The shared frame of every index page: its drawn opening with the title, then whatever list the page passes. */
export function ListingPage({ section, route, copy, after, children }: ListingPageProps) {
  const t = dictionary(section);
  return (
    <PageShell
      section={section}
      translations={translations(route)}
      crumbs={[
        { name: t.home, path: pathFor(section, { type: 'home' }) },
        { name: copy.name, path: pathFor(section, route) },
      ]}
      intro={{ title: copy.title, text: copy.intro, backdrop: backdropOf(route.type), after }}
    >
      {children}
    </PageShell>
  );
}

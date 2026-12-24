import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { NOINDEX_ROUTE_TYPES, pathFor, type Route, type SectionCode } from '@siyaha/seo-core';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';
import { backdropOf } from '@/lib/scenes';
import { pageExists, pageTranslations } from '@/lib/section-pages';
import { pageMetadata } from '@/lib/seo';
import { PageShell } from './page-shell';

export type SectionParams = Promise<{ section: string }>;

export interface ListingCopy {
  readonly name: string;
  readonly title: string;
  readonly intro: string;
}

export const listingMetadata = async (
  params: SectionParams,
  route: Route,
  copy: (section: SectionCode) => ListingCopy,
): Promise<Metadata> => {
  const section = requireSection((await params).section);
  if (!pageExists(section, route)) notFound();
  const text = copy(section);
  return pageMetadata({
    section,
    path: pathFor(section, route),
    title: text.title,
    description: text.intro,
    translations: pageTranslations(route),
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
  if (!pageExists(section, route)) notFound();
  const t = dictionary(section);
  return (
    <PageShell
      section={section}
      translations={pageTranslations(route)}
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

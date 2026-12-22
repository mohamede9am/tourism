import type { Metadata } from 'next';
import { SECTIONS, buildAlternates, canonicalUrl, type SectionCode, type Translation } from '@siyaha/seo-core';
import { BRAND, enabledSections, siteIndexable, siteUrl } from './site';

export interface PageMeta {
  readonly section: SectionCode;
  readonly path: string;
  readonly title: string;
  readonly description: string;
  readonly translations: readonly Translation[];
  /** False for pages that must stay out of search results whatever the environment. */
  readonly index?: boolean;
  readonly type?: 'website' | 'article';
}

/** The one place page metadata is built: canonical, hreflang, robots and Open Graph always agree. */
export const pageMetadata = (page: PageMeta): Metadata => {
  const base = siteUrl();
  const canonical = canonicalUrl(base, page.path);
  const { languages } = buildAlternates(base, page.translations, enabledSections());
  const indexable = siteIndexable() && page.index !== false;
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical, ...(Object.keys(languages).length ? { languages } : {}) },
    robots: indexable ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      title: page.title,
      description: page.description,
      url: canonical,
      siteName: BRAND.name,
      locale: SECTIONS[page.section].language,
      type: page.type ?? 'website',
    },
  };
};

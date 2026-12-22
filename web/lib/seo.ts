import type { Metadata } from 'next';
import { SECTIONS, buildAlternates, canonicalUrl, type SectionCode, type Translation } from '@siyaha/seo-core';
import { BRAND, enabledSections, shareImagePath, siteIndexable, siteUrl } from './site';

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

const TITLE_MAX = 60;
const DESCRIPTION_MAX = 160;

/** The brand is added to a title only while the whole still fits on a results page. */
export const titleFor = (title: string): Metadata['title'] =>
  Array.from(`${title} | ${BRAND.name}`).length > TITLE_MAX ? { absolute: title } : title;

/** A long summary is cut at the last whole word that fits, never in the middle of one. */
const DESCRIPTION_MIN = 70;

/** The longest run of whole sentences that fits the limit, when it is still long enough to be a description. */
const wholeSentences = (clean: string): string | null => {
  const head = Array.from(clean).slice(0, DESCRIPTION_MAX).join('');
  const end = Math.max(head.lastIndexOf('. '), head.lastIndexOf('؟ '), head.lastIndexOf('? '), head.lastIndexOf('! '));
  const kept = end > 0 ? head.slice(0, end + 1) : '';
  return Array.from(kept).length >= DESCRIPTION_MIN ? kept : null;
};

export const clampDescription = (text: string): string => {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (Array.from(clean).length <= DESCRIPTION_MAX) return clean;
  const sentences = wholeSentences(clean);
  if (sentences) return sentences;
  const cut = Array.from(clean)
    .slice(0, DESCRIPTION_MAX - 1)
    .join('');
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:،؛.]+$/, '')}…`;
};

/** The one place page metadata is built: canonical, hreflang, robots and Open Graph always agree. */
export const pageMetadata = (page: PageMeta): Metadata => {
  const base = siteUrl();
  const canonical = canonicalUrl(base, page.path);
  const { languages } = buildAlternates(base, page.translations, enabledSections());
  const indexable = siteIndexable() && page.index !== false;
  const description = clampDescription(page.description);
  const image = { url: `${base}${shareImagePath(page.section)}`, width: 1200, height: 630 };
  return {
    title: titleFor(page.title),
    description,
    alternates: { canonical, ...(Object.keys(languages).length ? { languages } : {}) },
    robots: indexable ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      title: page.title,
      description,
      url: canonical,
      siteName: BRAND.name,
      locale: SECTIONS[page.section].language,
      type: page.type ?? 'website',
      images: [image],
    },
    twitter: { card: 'summary_large_image', title: page.title, description, images: [image.url] },
  };
};

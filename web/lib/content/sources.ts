import type { SectionCode } from '@siyaha/seo-core';
import { inLanguage } from '../language';
import type { SourceLink } from './types';

/** How a source is named to a reader of one section. Most are English pages, so other sections show that label. */
export const sourceLabel = (source: SourceLink, section: SectionCode): string =>
  inLanguage(section, { en: source.label, ...(source.labelAr ? { ar: source.labelAr } : {}) });

import { SECTIONS, type SectionCode } from '@siyaha/seo-core';
import type { SourceLink } from './types';

/** How a source is named to a reader of one section. Arabic sections fall back to the English label. */
export const sourceLabel = (source: SourceLink, section: SectionCode): string =>
  SECTIONS[section].language.startsWith('ar') ? (source.labelAr ?? source.label) : source.label;

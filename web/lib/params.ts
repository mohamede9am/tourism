import { notFound } from 'next/navigation';
import { isSectionCode, type SectionCode } from '@siyaha/seo-core';
import { enabledSections } from './site';

/** The section of a request, or a 404 when it is unknown or not open yet. */
export const requireSection = (value: string): SectionCode => {
  if (!isSectionCode(value) || !enabledSections().includes(value)) notFound();
  return value;
};

export const sectionParams = (): { section: SectionCode }[] => enabledSections().map((section) => ({ section }));

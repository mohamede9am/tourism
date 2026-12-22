import { LAUNCH_SECTIONS, isSectionCode, orderSections, type SectionCode } from '@siyaha/seo-core';

/** The one place the brand is named. "Siyaha" is a working name until the owner picks the real one. */
export const BRAND = {
  name: 'Siyaha',
  nameAr: 'سياحة',
  logoPath: '/logo.svg',
} as const;

export const siteUrl = (): string => (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/+$/, '');

/** Only the real production domain is open to search engines. */
export const siteIndexable = (): boolean => process.env.SITE_INDEXABLE === 'true';

export const enabledSections = (): SectionCode[] => {
  const fromEnv = (process.env.ENABLED_SECTIONS ?? '')
    .split(',')
    .map((value) => value.trim())
    .filter(isSectionCode);
  return orderSections(fromEnv.length ? fromEnv : LAUNCH_SECTIONS);
};

export const whatsappNumber = (): string => (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '').replace(/\D/g, '');

export const organizationId = (): string => `${siteUrl()}#organization`;

/**
 * Where map tiles come from. The default is OpenStreetMap's own server, which is meant for light use: a tile provider
 * with a plan is set here before launch (docs/engineering/06-maps.md).
 */
export const mapTiles = (): { url: string; attribution: string } => ({
  url: process.env.NEXT_PUBLIC_MAP_TILES_URL ?? 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  attribution: process.env.NEXT_PUBLIC_MAP_ATTRIBUTION ?? '© OpenStreetMap contributors',
});

/** The picture shown when a page of one section is shared: an asset, not a page, so not in the route registry. */
export const shareImagePath = (section: SectionCode): string => `/${section}/opengraph-image`;

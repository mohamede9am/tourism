import { LAUNCH_SECTIONS, isSectionCode, orderSections, type SectionCode } from '@siyaha/seo-core';
import { siteSettings } from './settings';

const settings = siteSettings();

/**
 * The one place the brand is named. The names come from the settings the owner saves in the dashboard
 * (`lib/settings.ts`); "Siyaha" is the working name until then.
 */
export const BRAND = {
  name: settings.brandName,
  nameAr: settings.brandNameAr,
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

/** The number saved in the dashboard; the environment variable is the fallback for a build with nothing saved. */
export const whatsappNumber = (): string =>
  settings.whatsappNumber || (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '').replace(/\D/g, '');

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

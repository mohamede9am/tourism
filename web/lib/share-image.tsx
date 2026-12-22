import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { ReactElement } from 'react';
import { SECTIONS, type SectionCode } from '@siyaha/seo-core';
import { dictionary } from './i18n';
import { siteSettings } from './settings';
import { BRAND } from './site';

export const SHARE_IMAGE_SIZE = { width: 1200, height: 630 } as const;

/** The share image is drawn in the identity colours, so it follows the settings like the pages do. */
const { ink: INK, canvas: CANVAS, accent: ACCENT } = siteSettings().colors;

const FONT_DIR = 'node_modules/@fontsource';
const FONT_FILES = {
  latin: 'ibm-plex-sans/files/ibm-plex-sans-latin-700-normal.woff',
  arabic: 'ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-arabic-700-normal.woff',
} as const;

const isArabic = (section: SectionCode): boolean => SECTIONS[section].language.startsWith('ar');

/** The fonts are read from the installed packages at build time, so the image never waits on a network request. */
export const shareImageFonts = async (section: SectionCode) => {
  const file = isArabic(section) ? FONT_FILES.arabic : FONT_FILES.latin;
  const data = await readFile(join(process.cwd(), FONT_DIR, file));
  return [{ name: 'Plex', data, weight: 700 as const, style: 'normal' as const }];
};

/**
 * The image renderer joins Arabic letters but lays words out left to right. Each word is its own box in a reversed,
 * wrapping row, so a right-to-left sentence reads in order on every line.
 */
const wordRow = (rtl: boolean) =>
  ({ display: 'flex', flexWrap: 'wrap', flexDirection: rtl ? 'row-reverse' : 'row' }) as const;

/** The picture a link to the site shows when it is shared: brand name, the home page promise, the identity colours. */
export const shareImage = (section: SectionCode): ReactElement => {
  const arabic = isArabic(section);
  const t = dictionary(section);
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: arabic ? 'flex-end' : 'flex-start',
        padding: 80,
        background: INK,
        color: CANVAS,
        fontFamily: 'Plex',
        direction: arabic ? 'rtl' : 'ltr',
      }}
    >
      <div style={{ display: 'flex', fontSize: 44, color: CANVAS }}>{arabic ? BRAND.nameAr : BRAND.name}</div>
      <div style={{ ...wordRow(arabic), fontSize: 84, lineHeight: 1.15, maxWidth: 980, columnGap: 24 }}>
        {t.heroTitle.split(' ').map((word, index) => (
          <div key={index} style={{ display: 'flex' }}>
            {word}
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', width: 220, height: 14, background: ACCENT }} />
    </div>
  );
};

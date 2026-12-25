import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { SECTIONS, absoluteUrl, pathFor, travelAgency } from '@siyaha/seo-core';
import { AssistantLauncher } from '@/components/assistant/launcher';
import { MeasureVisits } from '@/components/measure-visits';
import { FigureMotion } from '@/components/motion/figure-motion';
import { PageTransitions } from '@/components/motion/page-transitions';
import { JsonLd } from '@/components/seo';
import { assistantCopy } from '@/lib/assistant/copy';
import { requireSection, sectionParams } from '@/lib/params';
import { themeCss } from '@/lib/settings';
import { BRAND, siteUrl, organizationId, whatsappNumber } from '@/lib/site';
import '../globals.css';

export const generateStaticParams = sectionParams;

/** An Arabic page also sets its digits and Latin names in the Latin family, so it preloads that one too. */
const FONTS = {
  ltr: ['alexandria-latin.woff2'],
  rtl: ['alexandria-arabic.woff2', 'alexandria-latin.woff2'],
} as const;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: BRAND.name, template: `%s | ${BRAND.name}` },
};

export default async function SectionLayout(props: { children: ReactNode; params: Promise<{ section: string }> }) {
  const section = requireSection((await props.params).section);
  const { language, dir } = SECTIONS[section];
  const base = siteUrl();
  return (
    <html lang={language} dir={dir}>
      <head>
        {/* The fonts this page's script is set in, asked for before the stylesheet is read. */}
        {FONTS[dir].map((file) => (
          <link key={file} rel="preload" href={`/fonts/${file}`} as="font" type="font/woff2" crossOrigin="anonymous" />
        ))}
        {/* The identity colours from the settings, after the stylesheet's defaults so they win. */}
        <style id="theme">{themeCss()}</style>
      </head>
      <body>
        <PageTransitions>{props.children}</PageTransitions>
        <MeasureVisits />
        <FigureMotion />
        <AssistantLauncher section={section} label={assistantCopy(section).open} whatsappNumber={whatsappNumber()} />
        <JsonLd
          data={travelAgency({
            id: organizationId(),
            name: BRAND.name,
            url: absoluteUrl(base, pathFor(section, { type: 'home' })),
            logoUrl: `${base}${BRAND.logoPath}`,
          })}
        />
      </body>
    </html>
  );
}

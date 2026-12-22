import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { SECTIONS, absoluteUrl, pathFor, travelAgency } from '@siyaha/seo-core';
import { JsonLd } from '@/components/seo';
import { requireSection, sectionParams } from '@/lib/params';
import { themeCss } from '@/lib/settings';
import { BRAND, siteUrl, organizationId } from '@/lib/site';
import '../globals.css';

export const generateStaticParams = sectionParams;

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
        {/* The identity colours from the settings, after the stylesheet's defaults so they win. */}
        <style id="theme">{themeCss()}</style>
      </head>
      <body>
        {props.children}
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

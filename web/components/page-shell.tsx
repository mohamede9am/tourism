import type { ReactNode } from 'react';
import type { SectionCode, Translation } from '@siyaha/seo-core';
import { Breadcrumbs, type Crumb } from './seo';
import { SiteFooter, SiteHeader } from './site';

/** Header, breadcrumbs, content and a footer whose section switcher knows this page's translations. */
export function PageShell(props: {
  section: SectionCode;
  translations: readonly Translation[];
  crumbs?: readonly Crumb[];
  narrow?: boolean;
  children: ReactNode;
}) {
  const { section, translations, crumbs = [], narrow = false, children } = props;
  return (
    <>
      <SiteHeader section={section} />
      <main className={`mx-auto px-4 py-8 ${narrow ? 'max-w-prose' : 'max-w-page'}`}>
        <Breadcrumbs crumbs={crumbs} />
        <div className={crumbs.length > 1 ? 'mt-6' : ''}>{children}</div>
      </main>
      <SiteFooter section={section} translations={translations} />
    </>
  );
}

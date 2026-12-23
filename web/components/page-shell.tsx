import type { ReactNode } from 'react';
import type { SectionCode, Translation } from '@siyaha/seo-core';
import { dictionary } from '@/lib/i18n';
import { Breadcrumbs, type Crumb } from './seo';
import { SiteFooter, SiteHeader } from './site';

/** Header, breadcrumbs, content and a footer whose section switcher knows this page's translations. */
export function PageShell(props: {
  section: SectionCode;
  translations: readonly Translation[];
  crumbs?: readonly Crumb[];
  narrow?: boolean;
  /** Drawn to both edges of the window, above the page's column and under the header. */
  opening?: ReactNode;
  children: ReactNode;
}) {
  const { section, translations, crumbs = [], narrow = false, opening, children } = props;
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-[1100] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        {dictionary(section).skipToContent}
      </a>
      <SiteHeader section={section} over={Boolean(opening)} />
      <main id="content" className="w-full flex-1">
        {opening}
        <div className={`mx-auto w-full px-4 py-8 ${narrow ? 'max-w-prose' : 'max-w-page'}`}>
          <Breadcrumbs crumbs={crumbs} />
          <div className={crumbs.length > 1 ? 'mt-6' : ''}>{children}</div>
        </div>
      </main>
      <SiteFooter section={section} translations={translations} />
    </div>
  );
}

import type { ReactNode } from 'react';
import type { SectionCode, Translation } from '@siyaha/seo-core';
import { dictionary } from '@/lib/i18n';
import { SiteFooter } from './header/site-footer';
import { SiteHeader } from './header/site-header';
import { PageOpening, type PageIntro } from './opening/page-opening';
import type { Crumb } from './seo';

interface PageShellProps {
  readonly section: SectionCode;
  readonly translations: readonly Translation[];
  readonly crumbs?: readonly Crumb[];
  readonly narrow?: boolean;
  /** The page's title and first lines, drawn over the city. The page then has no `h1` of its own. */
  readonly intro?: PageIntro;
  /** An opening of the page's own, in place of the shared one: the home page has one. */
  readonly opening?: ReactNode;
  readonly children: ReactNode;
}

/** Header, opening, content and a footer whose section switcher knows this page's translations. */
export function PageShell(props: PageShellProps) {
  const { section, translations, crumbs = [], narrow = false, intro, children } = props;
  const opening = props.opening ?? (intro && <PageOpening section={section} crumbs={crumbs} {...intro} />);
  const over = Boolean(opening);
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-[1100] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        {dictionary(section).skipToContent}
      </a>
      <SiteHeader section={section} translations={translations} over={over} />
      <main id="content" className={`w-full flex-1 ${over ? '' : 'pt-20'}`}>
        {opening}
        <div className={`mx-auto w-full px-4 py-10 ${narrow ? 'max-w-prose' : 'max-w-page'}`}>{children}</div>
      </main>
      <SiteFooter section={section} translations={translations} />
    </div>
  );
}

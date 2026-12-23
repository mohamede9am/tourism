import Link from 'next/link';
import { pathFor, type SectionCode } from '@siyaha/seo-core';
import { seriesOf } from '@/lib/content/repository';
import type { Article } from '@/lib/content/types';
import { dictionary } from '@/lib/i18n';

const BADGE = 'grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm font-semibold tabular-nums';

/**
 * The series a story belongs to: its parts in the order they are meant to be read, the one on screen marked, the
 * rest as links. The parts are numbered because they are a sequence; the page that introduces the series is not.
 */
export function SeriesNav({ section, article }: { section: SectionCode; article: Pick<Article, 'id' | 'series'> }) {
  const found = seriesOf(section, article);
  if (!found || found.parts.length < 2) return null;
  const t = dictionary(section);
  return (
    <nav aria-label={found.name} className="mt-10 rounded-2xl border border-line bg-paper p-5">
      <p className="text-sm text-muted">{t.seriesLabel}</p>
      <p className="mt-1 text-lg font-semibold">{found.name}</p>
      <ol className="mt-4 space-y-3">
        {found.parts.map((part) => {
          const number = part.series?.part ?? 0;
          const here = part.id === article.id;
          const href = pathFor(section, {
            type: part.kind === 'history' ? 'historyArticle' : 'guideArticle',
            slug: part.text.slug,
          });
          return (
            <li key={part.id} className="flex items-start gap-3">
              <span className={`${BADGE} ${here ? 'bg-accent text-paper' : 'bg-ink/5 text-ink'}`} aria-hidden="true">
                {number === 0 ? '≡' : number}
              </span>
              <span className="pt-0.5">
                {here ? (
                  <span aria-current="page" className="font-semibold">
                    {part.text.title}
                  </span>
                ) : (
                  <Link href={href} className="underline underline-offset-4">
                    {part.text.title}
                  </Link>
                )}
                {number === 0 && <span className="block text-sm text-muted">{t.seriesWhole}</span>}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

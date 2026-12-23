import Link from 'next/link';
import { pathFor, type SectionCode } from '@siyaha/seo-core';
import { AxisLabels, Track, type TrackMark } from '@/components/infographics/time-track';
import { datedArticles } from '@/lib/history-time';
import { dictionary } from '@/lib/i18n';
import { axisOf } from '@/lib/time-line';

const ROW = 'grid gap-x-6 gap-y-1 sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]';

const wordsOf = (section: SectionCode) => {
  const t = dictionary(section);
  return { before: t.eraBefore, after: t.eraAfter };
};

/**
 * Every history page on one line of time, drawn to scale: a row for each page, marked where the dates it gives
 * fall. It shows at a glance what a list of titles cannot: which stories are neighbours in time and which are
 * thousands of years apart. Each row is a link to its page.
 */
export function TimeExplorer({ section, level: Heading = 'h2' }: { section: SectionCode; level?: 'h2' | 'h3' }) {
  const articles = datedArticles(section);
  if (articles.length < 2) return null;
  const t = dictionary(section);
  const axis = axisOf(articles.flatMap((article) => article.spans));
  return (
    <section data-figure className="rounded-2xl border border-line bg-paper p-5 sm:p-6">
      <Heading className="text-2xl font-semibold">{t.timeLineTitle}</Heading>
      <p className="mt-2 max-w-prose text-muted">{t.timeLineIntro}</p>
      <div className={`${ROW} mt-6`}>
        <AxisLabels axis={axis} words={wordsOf(section)} />
      </div>
      <ol>
        {articles.map((article, index) => (
          <li key={article.id} className={`${ROW} relative items-center border-t border-line py-2.5 first:border-t-0`}>
            <Track axis={axis} marks={article.spans.map((span) => ({ span }))} order={index} />
            <Link
              href={article.path}
              className="font-medium underline-offset-4 after:absolute after:inset-0 hover:underline"
            >
              {article.title}
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

/**
 * The same line of time as one rail on a history page: the dates this page gives in the brand colour, the dates of
 * the other pages faint behind them. It answers "when was this?" before the reader has read a word.
 */
export function TimeRibbon({ section, articleId }: { section: SectionCode; articleId: string }) {
  const articles = datedArticles(section);
  const current = articles.find((article) => article.id === articleId);
  if (!current || articles.length < 2) return null;
  const t = dictionary(section);
  const axis = axisOf(articles.flatMap((article) => article.spans));
  const others: TrackMark[] = articles
    .filter((article) => article.id !== articleId)
    .flatMap((article) => article.spans.map((span) => ({ span, tone: 'faint' as const })));
  const marks: TrackMark[] = [...others, ...current.spans.map((span) => ({ span }))];
  return (
    <aside data-figure className="mt-6 rounded-2xl border border-line bg-paper p-4 sm:p-5">
      <AxisLabels axis={axis} words={wordsOf(section)} />
      <Track axis={axis} marks={marks} />
      <p className="mt-2 text-sm text-muted">
        {t.timeRibbonCaption}{' '}
        <Link href={pathFor(section, { type: 'historyIndex' })} className="underline underline-offset-4">
          {t.timeRibbonLink}
        </Link>
      </p>
    </aside>
  );
}

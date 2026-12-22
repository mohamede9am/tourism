import Link from 'next/link';
import { pathFor, type SectionCode } from '@siyaha/seo-core';
import { articlesAbout } from '@/lib/content/repository';

interface RelatedArticlesProps {
  readonly section: SectionCode;
  readonly attractionIds: readonly string[];
  readonly title: string;
  /** An article to leave out: the one the reader is already on. */
  readonly exceptId?: string;
}

/** The articles written about a set of places. Renders nothing when there are none. */
export function RelatedArticles({ section, attractionIds, title, exceptId }: RelatedArticlesProps) {
  const items = articlesAbout(section, attractionIds).filter((item) => item.id !== exceptId);
  if (items.length === 0) return null;
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              href={pathFor(section, {
                type: item.kind === 'history' ? 'historyArticle' : 'guideArticle',
                slug: item.text.slug,
              })}
              className="flex h-full flex-col rounded-lg border border-line bg-paper p-4 transition-colors hover:border-accent"
            >
              <span className="font-semibold">{item.text.title}</span>
              <span className="mt-1 line-clamp-2 text-sm text-muted">{item.text.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

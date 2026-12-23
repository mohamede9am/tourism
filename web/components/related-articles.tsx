import { type SectionCode } from '@siyaha/seo-core';
import { LinkCards } from '@/components/link-cards';
import { articleCard } from '@/lib/article-cards';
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
      <div className="mt-4">
        <LinkCards items={items.map((item) => articleCard(section, item))} compact />
      </div>
    </section>
  );
}

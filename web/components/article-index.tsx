import Link from 'next/link';
import { pathFor, type SectionCode } from '@siyaha/seo-core';
import { LinkCards } from '@/components/link-cards';
import { articleCard } from '@/lib/article-cards';
import { articlesInTopic, listArticles, listTopics } from '@/lib/content/repository';

type Kind = 'guide' | 'history';
/** The articles of one kind under their topics, each topic linked to its own page. Articles with no topic come last. */
export function ArticleIndex({ section, kind }: { section: SectionCode; kind: Kind }) {
  const topics = listTopics(section, kind).map((topic) => ({ topic, articles: articlesInTopic(section, topic) }));
  const filed = new Set(topics.flatMap((entry) => entry.articles.map((item) => item.id)));
  const rest = listArticles(section, kind).filter((item) => !filed.has(item.id));
  return (
    <>
      {topics.map(({ topic, articles }) => (
        <section key={topic.id} className="mt-14 first:mt-0">
          <h2 className="home-title">
            <Link
              href={pathFor(section, {
                type: kind === 'guide' ? 'guideTopic' : 'historyTopic',
                topic: topic.text.slug,
              })}
              className="underline-offset-4 hover:underline"
            >
              {topic.text.title}
            </Link>
          </h2>
          <p className="mt-2 max-w-prose text-muted">{topic.text.intro}</p>
          <div className="mt-5">
            <LinkCards items={articles.map((item) => articleCard(section, item))} />
          </div>
        </section>
      ))}
      {rest.length > 0 && (
        <section className="mt-10">
          <LinkCards items={rest.map((item) => articleCard(section, item))} />
        </section>
      )}
    </>
  );
}

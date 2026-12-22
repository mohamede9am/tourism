import Link from 'next/link';
import { pathFor, type SectionCode } from '@siyaha/seo-core';
import { LinkList } from '@/components/listing-page';
import { articlesInTopic, listArticles, listTopics } from '@/lib/content/repository';

type Kind = 'guide' | 'history';
type ArticleView = ReturnType<typeof listArticles>[number];

const toItem = (section: SectionCode, kind: Kind, item: ArticleView) => ({
  key: item.id,
  title: item.text.title,
  note: item.text.description,
  path: pathFor(section, {
    type: kind === 'guide' ? 'guideArticle' : 'historyArticle',
    slug: item.text.slug,
  }),
});

/** The articles of one kind under their topics, each topic linked to its own page. Articles with no topic come last. */
export function ArticleIndex({ section, kind }: { section: SectionCode; kind: Kind }) {
  const topics = listTopics(section, kind).map((topic) => ({ topic, articles: articlesInTopic(section, topic) }));
  const filed = new Set(topics.flatMap((entry) => entry.articles.map((item) => item.id)));
  const rest = listArticles(section, kind).filter((item) => !filed.has(item.id));
  return (
    <>
      {topics.map(({ topic, articles }) => (
        <section key={topic.id} className="mt-10 first:mt-0">
          <h2 className="text-2xl font-semibold">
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
          <div className="mt-2">
            <LinkList items={articles.map((item) => toItem(section, kind, item))} />
          </div>
        </section>
      ))}
      {rest.length > 0 && (
        <section className="mt-10">
          <LinkList items={rest.map((item) => toItem(section, kind, item))} />
        </section>
      )}
    </>
  );
}

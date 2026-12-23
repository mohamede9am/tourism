import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pathFor, type Route } from '@siyaha/seo-core';
import { articlesInTopic, decodeSlug, findTopic, listTopics } from '@/lib/content/repository';
import type { Article, Topic } from '@/lib/content/types';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';
import { pageMetadata } from '@/lib/seo';
import { enabledSections } from '@/lib/site';
import { articleCard } from '@/lib/article-cards';
import { backdropOf, backdropOfArticle } from '@/lib/scenes';
import { LinkCards } from './link-cards';
import { PageShell } from './page-shell';

type Kind = Article['kind'];
export type TopicParams = Promise<{ section: string; topic: string }>;

const topicRoute = (kind: Kind, slug: string): Route =>
  kind === 'history' ? { type: 'historyTopic', topic: slug } : { type: 'guideTopic', topic: slug };
const indexRoute = (kind: Kind): Route => ({ type: kind === 'history' ? 'historyIndex' : 'guideIndex' });
export const topicStaticParams = (kind: Kind) => () =>
  enabledSections().flatMap((section) =>
    listTopics(section, kind).map((topic) => ({ section, topic: topic.text.slug })),
  );

/** A topic counts as translated only in sections where it has at least one article. */
const translationsOf = (topic: Topic) =>
  enabledSections().flatMap((section) => {
    const match = listTopics(section, topic.kind).find((item) => item.id === topic.id);
    return match ? [{ section, path: pathFor(section, topicRoute(topic.kind, match.text.slug)) }] : [];
  });

const load = async (kind: Kind, params: TopicParams) => {
  const raw = await params;
  const section = requireSection(raw.section);
  const topic = findTopic(section, kind, decodeSlug(raw.topic));
  if (!topic) notFound();
  return { section, topic, path: pathFor(section, topicRoute(kind, topic.text.slug)) };
};

export const topicMetadata = async (kind: Kind, params: TopicParams): Promise<Metadata> => {
  const { section, topic, path } = await load(kind, params);
  return pageMetadata({
    section,
    path,
    title: topic.text.title,
    description: topic.text.intro,
    translations: translationsOf(topic),
  });
};

export async function TopicPage({ kind, params }: { kind: Kind; params: TopicParams }) {
  const { section, topic, path } = await load(kind, params);
  const t = dictionary(section);
  const articles = articlesInTopic(section, topic);
  const [first] = articles;
  return (
    <PageShell
      section={section}
      translations={translationsOf(topic)}
      crumbs={[
        { name: t.home, path: pathFor(section, { type: 'home' }) },
        { name: kind === 'history' ? t.history : t.guide, path: pathFor(section, indexRoute(kind)) },
        { name: topic.text.name, path },
      ]}
      intro={{
        title: topic.text.title,
        text: topic.text.intro,
        backdrop: first ? backdropOfArticle(first) : backdropOf(`${kind}Index`),
      }}
    >
      <LinkCards items={articles.map((item) => articleCard(section, item))} stack />
    </PageShell>
  );
}

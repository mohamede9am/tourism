import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { pathFor, type Route, type SectionCode } from '@siyaha/seo-core';
import { articlesInTopic, decodeSlug, findTopic, listTopics } from '@/lib/content/repository';
import type { Article, Topic } from '@/lib/content/types';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';
import { pageMetadata } from '@/lib/seo';
import { enabledSections } from '@/lib/site';
import { LinkList } from './listing-page';
import { PageShell } from './page-shell';

type Kind = Article['kind'];
export type TopicParams = Promise<{ section: string; topic: string }>;

const topicRoute = (kind: Kind, slug: string): Route =>
  kind === 'history' ? { type: 'historyTopic', topic: slug } : { type: 'guideTopic', topic: slug };
const indexRoute = (kind: Kind): Route => ({ type: kind === 'history' ? 'historyIndex' : 'guideIndex' });
const articleRoute = (kind: Kind, slug: string): Route =>
  kind === 'history' ? { type: 'historyArticle', slug } : { type: 'guideArticle', slug };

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

/** The topics of one kind as links, for the index page of that kind. Renders nothing when there are none. */
export function TopicLinks({ section, kind, label }: { section: SectionCode; kind: Kind; label: string }) {
  const topics = listTopics(section, kind);
  if (topics.length === 0) return null;
  return (
    <nav aria-label={label} className="mb-8">
      <ul className="flex flex-wrap gap-2">
        {topics.map((topic) => (
          <li key={topic.id}>
            <Link
              href={pathFor(section, topicRoute(kind, topic.text.slug))}
              className="inline-flex rounded-full border border-line bg-paper px-4 py-2 text-sm hover:border-ink"
            >
              {topic.text.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export async function TopicPage({ kind, params }: { kind: Kind; params: TopicParams }) {
  const { section, topic, path } = await load(kind, params);
  const t = dictionary(section);
  const items = articlesInTopic(section, topic).map((item) => ({
    key: item.id,
    title: item.text.title,
    note: item.text.description,
    path: pathFor(section, articleRoute(kind, item.text.slug)),
  }));
  return (
    <PageShell
      section={section}
      translations={translationsOf(topic)}
      crumbs={[
        { name: t.home, path: pathFor(section, { type: 'home' }) },
        { name: kind === 'history' ? t.history : t.guide, path: pathFor(section, indexRoute(kind)) },
        { name: topic.text.name, path },
      ]}
    >
      <h1 className="text-4xl font-semibold leading-tight">{topic.text.title}</h1>
      <p className="mt-4 max-w-prose text-lg text-muted">{topic.text.intro}</p>
      <div className="mt-8">
        <LinkList items={items} />
      </div>
    </PageShell>
  );
}

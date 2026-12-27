import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SECTIONS, absoluteUrl, article as articleJsonLd, pathFor, type SectionCode } from '@siyaha/seo-core';
import {
  attractionsById,
  decodeSlug,
  findArticle,
  listArticles,
  tourById,
  translationsOf,
} from '@/lib/content/repository';
import type { Article } from '@/lib/content/types';
import { articleRoute } from '@/lib/article-cards';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';
import { backdropOfArticle } from '@/lib/scenes';
import { pageMetadata } from '@/lib/seo';
import { enabledSections, organizationId, siteUrl } from '@/lib/site';
import { audioForArticle } from '@/lib/audio/repository';
import { ArticleBody } from './article/body';
import { articlePhotos } from './article/photos';
import { SeriesNav } from './article/series-nav';
import { ArticleSticky, TourCtaCard, TourCtaInline } from './article/tour-cta';
import { AudioLink } from './audio/audio-link';
import { Faq } from './blocks';
import { Gallery } from './gallery';
import { brandName } from './header/site-header';
import { ItineraryLinks } from './itinerary/links';
import { TimeRibbon } from './history/time-explorer';
import { PlaceMap } from './map/place-map';
import { PageShell } from './page-shell';
import { RelatedArticles } from './related-articles';
import { Story } from './story';
import { leadPhotos, photoUrl } from '@/lib/content/images';
import { sourceLabel } from '@/lib/content/sources';
import { JsonLd } from './seo';

type Kind = Article['kind'];
export type ArticleParams = Promise<{ section: string; slug: string }>;

export const articleStaticParams = (kind: Kind) => () =>
  enabledSections().flatMap((section) =>
    listArticles(section, kind).map((item) => ({ section, slug: item.text.slug })),
  );

const load = async (kind: Kind, params: ArticleParams) => {
  const raw = await params;
  const section = requireSection(raw.section);
  const item = findArticle(section, kind, decodeSlug(raw.slug));
  if (!item) notFound();
  const path = pathFor(section, articleRoute(kind, item.text.slug));
  const translations = translationsOf(item.t, (text) => articleRoute(kind, text.slug));
  return { section, item, path, translations };
};

export const articleMetadata = async (kind: Kind, params: ArticleParams): Promise<Metadata> => {
  const { section, item, path, translations } = await load(kind, params);
  return pageMetadata({
    section,
    path,
    title: item.text.title,
    description: item.text.description,
    translations,
    type: 'article',
  });
};

/** A history page shows where its dates fall on the line of time. A travel guide has no place on that line. */
function When({ kind, section, articleId }: { kind: Article['kind']; section: SectionCode; articleId: string }) {
  return kind === 'history' ? <TimeRibbon section={section} articleId={articleId} /> : null;
}

/** Guide and history articles share one layout: answer first, the tour it sells, the body, sources, questions. */
const articleImage = (placeIds: readonly string[]): { image?: string } => {
  const [lead] = leadPhotos(placeIds);
  return lead ? { image: photoUrl(lead.photo, 1440) } : {};
};

export async function ArticlePage({ kind, params }: { kind: Kind; params: ArticleParams }) {
  const { section, item, path, translations } = await load(kind, params);
  const t = dictionary(section);
  const author = item.author ?? t.editorialTeam.replace('{brand}', brandName(section));
  const tour = tourById(section, item.primaryTourId);
  const places = attractionsById(section, item.attractionIds);
  const photos = articlePhotos(section, item.attractionIds, item.id);
  // A story set far from Cairo does not promise that the tour goes there.
  const lead = item.attractionIds.length === 0 ? t.ctaLeadElsewhere : undefined;
  const formatDate = new Intl.DateTimeFormat(SECTIONS[section].language, { dateStyle: 'long' });

  return (
    <PageShell
      section={section}
      translations={translations}
      narrow
      crumbs={[
        { name: t.home, path: pathFor(section, { type: 'home' }) },
        {
          name: kind === 'guide' ? t.guide : t.history,
          path: pathFor(section, { type: kind === 'guide' ? 'guideIndex' : 'historyIndex' }),
        },
        { name: item.text.title, path },
      ]}
      intro={{
        title: item.text.title,
        backdrop: backdropOfArticle(item),
        after: (
          <p className="mt-3 text-sm">
            {t.by} {author} · {t.updated} {formatDate.format(new Date(item.updatedAt))}
          </p>
        ),
      }}
    >
      <article>
        <div className="read-progress" aria-hidden="true" />
        <p className="article-answer">{item.text.answer}</p>
        <AudioLink section={section} stop={audioForArticle(section, item.id)} />
        <When kind={kind} section={section} articleId={item.id} />
        <Story section={section} articleId={item.id} />
        <Gallery
          items={photos.gallery}
          section={section}
          label={t.photos}
          previous={t.galleryPrevious}
          next={t.galleryNext}
        />

        <ArticleBody
          section={section}
          sections={item.text.sections}
          breaks={photos.breaks}
          cta={<TourCtaInline section={section} tour={tour} fromPath={path} lead={lead} />}
        />

        <SeriesNav section={section} article={item} />

        {item.text.sources.length > 0 && (
          <section className="mt-10">
            <h2 className="text-xl font-semibold">{t.sources}</h2>
            <ul className="mt-3 list-disc space-y-1 ps-5 text-sm">
              {item.text.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} rel="noopener" className="underline underline-offset-4">
                    {sourceLabel(source, section)}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {places.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-4 text-2xl font-semibold">{t.placesMentioned}</h2>
            <PlaceMap section={section} places={places} label={t.placesMentioned} />
          </section>
        )}

        <RelatedArticles
          section={section}
          attractionIds={item.attractionIds}
          title={t.moreReading}
          exceptId={item.id}
        />

        {tour && <ItineraryLinks section={section} tourId={tour.id} />}
        <Faq section={section} items={item.text.faq} />
        <TourCtaCard section={section} tour={tour} fromPath={path} lead={lead} />
      </article>
      <ArticleSticky section={section} tour={tour} fromPath={path} />

      <JsonLd
        data={articleJsonLd({
          headline: item.text.title,
          description: item.text.description,
          url: absoluteUrl(siteUrl(), path),
          language: SECTIONS[section].language,
          publishedAt: item.publishedAt,
          modifiedAt: item.updatedAt,
          ...(item.author ? { authorName: item.author } : {}),
          organizationId: organizationId(),
          ...articleImage(item.attractionIds),
          citations: item.text.sources.map((source) => ({ name: sourceLabel(source, section), url: source.url })),
        })}
      />
    </PageShell>
  );
}

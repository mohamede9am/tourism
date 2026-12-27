import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SECTIONS, absoluteUrl, audioObject, pathFor } from '@siyaha/seo-core';
import { TourCtaCard } from '@/components/article/tour-cta';
import { StopOpening } from '@/components/audio/stop-opening';
import { Transcript } from '@/components/audio/transcript';
import { LinkCards } from '@/components/link-cards';
import { PlaceMap } from '@/components/map/place-map';
import { PageShell } from '@/components/page-shell';
import { RelatedArticles } from '@/components/related-articles';
import { JsonLd } from '@/components/seo';
import { audioCards } from '@/lib/audio/cards';
import { audioCopy } from '@/lib/audio/copy';
import { audioRoute, audioSources, audioTranslations, findAudioStop, listAudioStops } from '@/lib/audio/repository';
import { attractionsById, decodeSlug, tourById } from '@/lib/content/repository';
import { sourceLabel } from '@/lib/content/sources';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';
import { pageMetadata } from '@/lib/seo';
import { enabledSections, organizationId, siteUrl } from '@/lib/site';

type Props = { params: Promise<{ section: string; slug: string }> };

export const generateStaticParams = () =>
  enabledSections().flatMap((section) => listAudioStops(section).map((stop) => ({ section, slug: stop.text.slug })));

const load = async (params: Props['params']) => {
  const raw = await params;
  const section = requireSection(raw.section);
  const stop = findAudioStop(section, decodeSlug(raw.slug));
  if (!stop) notFound();
  return { section, stop, path: pathFor(section, audioRoute(stop.text.slug)) };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section, stop, path } = await load(params);
  const { title, description } = stop.text;
  return pageMetadata({ section, path, title, description, translations: audioTranslations(stop.id) });
}

export default async function AudioStopPage({ params }: Props) {
  const { section, stop, path } = await load(params);
  const t = dictionary(section);
  const copy = audioCopy(section);
  const { text, recording } = stop;
  const others = listAudioStops(section).filter((item) => item.id !== stop.id);
  const places = attractionsById(section, stop.attractionIds);
  const crumbs = [
    { name: t.home, path: pathFor(section, { type: 'home' }) },
    { name: copy.name, path: pathFor(section, { type: 'audioIndex' }) },
    { name: text.name, path },
  ];

  return (
    <PageShell
      section={section}
      translations={audioTranslations(stop.id)}
      narrow
      opening={<StopOpening section={section} stop={stop} crumbs={crumbs} />}
    >
      <p className="mb-8 leading-relaxed">
        <b className="font-semibold">{copy.stand}: </b>
        {text.stand}
      </p>
      <Transcript section={section} stop={stop} />
      <TourCtaCard section={section} tour={tourById(section, stop.primaryTourId)} fromPath={path} />
      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-semibold">{t.whereItIs}</h2>
        <PlaceMap section={section} places={places} label={text.name} />
      </section>
      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-semibold">{copy.more}</h2>
        <LinkCards items={audioCards(section, others)} compact />
      </section>
      <RelatedArticles section={section} attractionIds={stop.attractionIds} title={copy.read} limit={4} />
      <section className="mt-10 text-sm">
        <h2 className="text-lg font-semibold">{t.sources}</h2>
        <p className="mt-2 text-muted">{copy.voice}</p>
        <ul className="mt-3 list-disc space-y-1 ps-5">
          {audioSources(section, stop).map((source) => (
            <li key={source.url}>
              <a href={source.url} rel="noopener" className="underline underline-offset-4">
                {sourceLabel(source, section)}
              </a>
            </li>
          ))}
        </ul>
      </section>
      <JsonLd
        data={audioObject({
          name: text.title,
          description: text.description,
          url: absoluteUrl(siteUrl(), path),
          contentUrl: absoluteUrl(siteUrl(), recording.src),
          seconds: recording.seconds,
          language: SECTIONS[section].language,
          uploadedAt: stop.updatedAt,
          transcript: text.chapters.flatMap(({ lines }) => lines.map((line) => line.text)).join(' '),
          organizationId: organizationId(),
        })}
      />
    </PageShell>
  );
}

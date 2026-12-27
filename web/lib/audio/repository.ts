import { pathFor, type Route, type SectionCode, type Translation } from '@siyaha/seo-core';
import { audioStops } from '../content/seed/audio';
import { listArticles } from '../content/repository';
import type { SourceLink } from '../content/types';
import { enabledSections } from '../site';
import recordings from './recordings.json';
import type { AudioStop, AudioText, Recording } from './types';

export type AudioView = AudioStop & { readonly text: AudioText; readonly recording: Recording };

const RECORDINGS: Readonly<Record<string, Recording>> = recordings;

/** A stop exists in a section once it is written and recorded there. */
export const listAudioStops = (section: SectionCode): AudioView[] =>
  audioStops.flatMap((stop) => {
    const text = stop.t[section];
    const recording = RECORDINGS[`${stop.id}.${section}`];
    return text && recording ? [{ ...stop, text, recording }] : [];
  });

export const audioRoute = (slug: string): Route => ({ type: 'audioStop', slug });

export const findAudioStop = (section: SectionCode, slug: string): AudioView | undefined =>
  listAudioStops(section).find((stop) => stop.text.slug === slug);

/** The stop to offer beside a page about places, the one whose first place comes first. */
export const audioForPlaces = (section: SectionCode, placeIds: readonly string[]): AudioView | undefined =>
  listAudioStops(section).find((stop) => stop.attractionIds.some((id) => placeIds.includes(id)));

export const audioForArticle = (section: SectionCode, articleId: string): AudioView | undefined =>
  listAudioStops(section).find((stop) => stop.articleIds.includes(articleId));

export const audioTranslations = (id: string): Translation[] =>
  enabledSections().flatMap((section) => {
    const stop = listAudioStops(section).find((item) => item.id === id);
    return stop ? [{ section, path: pathFor(section, audioRoute(stop.text.slug)) }] : [];
  });

/** The sources of the articles a stop takes its facts from, each once. */
export const audioSources = (section: SectionCode, stop: AudioStop): SourceLink[] => {
  const all = listArticles(section, 'history')
    .filter((article) => stop.articleIds.includes(article.id))
    .flatMap((article) => article.text.sources);
  return [...new Map(all.map((source) => [source.url, source])).values()];
};

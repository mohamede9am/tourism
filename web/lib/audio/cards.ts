import { pathFor, type SectionCode } from '@siyaha/seo-core';
import { photoCard } from '../card-photo';
import type { CardItem } from '../card-item';
import { leadPhoto } from '../content/images';
import { sceneOfPlaces } from '../scenes';
import { minutesOf } from './copy';
import { audioRoute, type AudioView } from './repository';

/** The recorded stops as cards. */
export const audioCards = (section: SectionCode, stops: readonly AudioView[]): CardItem[] =>
  stops.map((stop) => {
    const photo = leadPhoto(stop.attractionIds[0] ?? '');
    return {
      key: stop.id,
      title: stop.text.name,
      note: `${minutesOf(section, stop.recording.seconds)}. ${stop.text.stand}`,
      path: pathFor(section, audioRoute(stop.text.slug)),
      photo: photo ? photoCard(photo, section) : undefined,
      backdrop: { scene: sceneOfPlaces(stop.attractionIds), sky: 'dusk' },
    };
  });

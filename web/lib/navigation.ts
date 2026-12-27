import { pathFor, type Route, type SectionCode } from '@siyaha/seo-core';
import { audioCopy } from './audio/copy';
import { photoCard, type CardPhoto } from './card-photo';
import { PEOPLE } from './content/images-people';
import { listMapThemes } from './content/repository';
import { dictionary } from './i18n';
import { pageExists } from './section-pages';

export interface NavLink {
  readonly label: string;
  readonly href: string;
}
export interface NavGroup {
  readonly id: 'trips' | 'explore' | 'read' | 'us';
  readonly title: string;
  readonly links: readonly NavLink[];
  /** Shown beside the links on a wide window. A group without one is a plain list. */
  readonly photo?: CardPhoto;
}

/** Every section of the site, once. The header, the phone's menu and the footer all read it, so none leaves one out. */
export const navigation = (section: SectionCode): readonly NavGroup[] => {
  const t = dictionary(section);
  const link = (label: string, route: Route): readonly NavLink[] =>
    pageExists(section, route) ? [{ label, href: pathFor(section, route) }] : [];
  const themes = listMapThemes(section).flatMap((theme) =>
    link(theme.text.name, { type: 'mapTheme', slug: theme.text.slug }),
  );
  return [
    {
      id: 'trips',
      title: t.navTrips,
      photo: photoCard(PEOPLE.rider, section),
      links: [
        ...link(t.navDayTours, { type: 'toursIndex' }),
        ...link(t.packages, { type: 'packages' }),
        ...link(t.itineraries, { type: 'itinerariesIndex' }),
        ...link(t.planTrip, { type: 'planYourTrip' }),
      ],
    },
    {
      id: 'explore',
      title: t.navExplore,
      photo: photoCard(PEOPLE.market, section),
      links: [...link(t.attractions, { type: 'attractionsIndex' }), ...link(t.map, { type: 'mapIndex' }), ...themes],
    },
    {
      id: 'read',
      title: t.navRead,
      photo: photoCard(PEOPLE.morning, section),
      links: [
        ...link(t.history, { type: 'historyIndex' }),
        ...link(audioCopy(section).name, { type: 'audioIndex' }),
        ...link(t.guide, { type: 'guideIndex' }),
        ...link(t.questions, { type: 'static', page: 'faq' }),
      ],
    },
    {
      id: 'us',
      title: t.navUs,
      links: [
        ...link(t.aboutUs, { type: 'static', page: 'about' }),
        ...link(t.contact, { type: 'static', page: 'contact' }),
        ...link(t.privacy, { type: 'legal', slug: 'privacy' }),
      ],
    },
  ];
};

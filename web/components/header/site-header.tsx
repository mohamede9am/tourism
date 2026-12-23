import { SECTIONS, pathFor, type SectionCode, type Translation } from '@siyaha/seo-core';
import { dictionary } from '@/lib/i18n';
import { BRAND, enabledSections } from '@/lib/site';
import { SECTION_LABELS, SECTION_SHORT } from '@/lib/section-labels';
import { HeaderBar, type HeaderLanguage } from './header-bar';
import './header.css';

export const brandName = (section: SectionCode): string =>
  SECTIONS[section].dir === 'rtl' ? BRAND.nameAr : BRAND.name;

/** The same page in the other languages, or their home page where it is not written yet. */
const languagesOf = (section: SectionCode, translations: readonly Translation[]): HeaderLanguage[] =>
  enabledSections()
    .filter((code) => code !== section)
    .map((code) => ({
      code: SECTIONS[code].language,
      hrefLang: SECTIONS[code].hreflang,
      name: SECTION_LABELS[code],
      short: SECTION_SHORT[code],
      href: translations.find((item) => item.section === code)?.path ?? pathFor(code, { type: 'home' }),
    }));

interface SiteHeaderProps {
  readonly section: SectionCode;
  readonly translations: readonly Translation[];
  /** The page opens on a drawing or a photo, so the header lies over it until the page is scrolled. */
  readonly over: boolean;
}

export function SiteHeader({ section, translations, over }: SiteHeaderProps) {
  const t = dictionary(section);
  const home = pathFor(section, { type: 'home' });
  return (
    <HeaderBar
      over={over}
      brand={brandName(section)}
      home={home}
      build={{ label: t.navBuild, href: `${home}#build` }}
      search={{ label: t.search, href: pathFor(section, { type: 'search' }) }}
      languages={languagesOf(section, translations)}
      copy={{ menu: t.navMenu, open: t.navOpen, close: t.navClose }}
      links={[
        { label: t.tours, href: pathFor(section, { type: 'toursIndex' }) },
        { label: t.packages, href: pathFor(section, { type: 'packages' }) },
        { label: t.attractions, href: pathFor(section, { type: 'attractionsIndex' }) },
        { label: t.map, href: pathFor(section, { type: 'mapIndex' }) },
        { label: t.history, href: pathFor(section, { type: 'historyIndex' }) },
        { label: t.guide, href: pathFor(section, { type: 'guideIndex' }) },
      ]}
    />
  );
}

import Link from 'next/link';
import { SECTIONS, pathFor, type SectionCode, type Translation } from '@siyaha/seo-core';
import { dictionary } from '@/lib/i18n';
import { siteSettings } from '@/lib/settings';
import { BRAND, enabledSections, siteIndexable } from '@/lib/site';

const SECTION_LABELS: Readonly<Record<SectionCode, string>> = {
  en: 'English',
  ar: 'العربية',
  de: 'Deutsch',
  ru: 'Русский',
  eg: 'مصر',
};

export const brandName = (section: SectionCode): string =>
  SECTIONS[section].dir === 'rtl' ? BRAND.nameAr : BRAND.name;

/** `over` lays the header on the home page's opening: no band of its own, and words in white. */
export function SiteHeader({ section, over = false }: { section: SectionCode; over?: boolean }) {
  const t = dictionary(section);
  const searchPath = pathFor(section, { type: 'search' });
  const links = [
    { label: t.tours, path: pathFor(section, { type: 'toursIndex' }) },
    { label: t.packages, path: pathFor(section, { type: 'packages' }) },
    { label: t.attractions, path: pathFor(section, { type: 'attractionsIndex' }) },
    { label: t.map, path: pathFor(section, { type: 'mapIndex' }) },
    { label: t.history, path: pathFor(section, { type: 'historyIndex' }) },
    { label: t.guide, path: pathFor(section, { type: 'guideIndex' }) },
    { label: t.search, path: searchPath },
  ];
  return (
    <header
      className={
        over
          ? 'absolute inset-x-0 top-0 z-30 text-white [text-shadow:0_1px_10px_rgb(12_20_45/0.6)]'
          : 'border-b border-line bg-paper'
      }
    >
      {!siteIndexable() && <p className="bg-ink px-4 py-1 text-center text-xs text-paper">{t.draftNotice}</p>}
      <div className="mx-auto flex max-w-page flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="flex items-center justify-between gap-4">
          <Link href={pathFor(section, { type: 'home' })} className="text-xl font-semibold">
            {brandName(section)}
          </Link>
          {/* On a phone the menu scrolls sideways, so search sits beside the name where it is always in reach. */}
          <Link href={searchPath} className="text-sm underline underline-offset-4 sm:hidden">
            {t.search}
          </Link>
        </div>
        <nav aria-label={t.home} className="max-w-full overflow-x-auto">
          <ul className="flex items-center gap-x-5 whitespace-nowrap text-sm sm:flex-wrap sm:gap-y-1">
            {links.map((link) => (
              <li key={link.path} className={link.path === searchPath ? 'hidden sm:list-item' : undefined}>
                <Link href={link.path} className="underline-offset-4 hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

/** Links to the same page in other sections when it exists there, otherwise to that section's home. */
export function SectionSwitcher({
  section,
  translations,
}: {
  section: SectionCode;
  translations: readonly Translation[];
}) {
  const others = enabledSections().filter((code) => code !== section);
  if (!others.length) return null;
  return (
    <ul className="flex gap-4 text-sm">
      {others.map((code) => {
        const match = translations.find((item) => item.section === code);
        return (
          <li key={code}>
            <Link
              href={match?.path ?? pathFor(code, { type: 'home' })}
              hrefLang={SECTIONS[code].hreflang}
              lang={SECTIONS[code].language}
              // The other language's name is set in the system font, so one word does not fetch a whole font family.
              style={{ fontFamily: 'system-ui, sans-serif' }}
              className="text-muted underline-offset-4 hover:underline"
            >
              {SECTION_LABELS[code]}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function SiteFooter({ section, translations }: { section: SectionCode; translations: readonly Translation[] }) {
  const t = dictionary(section);
  const links = [
    { label: t.planTrip, path: pathFor(section, { type: 'planYourTrip' }) },
    { label: t.itineraries, path: pathFor(section, { type: 'itinerariesIndex' }) },
    { label: t.questions, path: pathFor(section, { type: 'static', page: 'faq' }) },
    { label: t.aboutUs, path: pathFor(section, { type: 'static', page: 'about' }) },
    { label: t.contact, path: pathFor(section, { type: 'static', page: 'contact' }) },
    { label: t.privacy, path: pathFor(section, { type: 'legal', slug: 'privacy' }) },
  ];
  const settings = siteSettings();
  const legal = SECTIONS[section].dir === 'rtl' ? settings.legalLineAr : settings.legalLine;
  return (
    <footer className="mt-16 border-t border-line bg-paper">
      <div className="mx-auto max-w-page px-4 py-8 text-sm text-muted">
        <nav aria-label={t.aboutUs}>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {links.map((link) => (
              <li key={link.path}>
                <Link href={link.path} className="underline-offset-4 hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p>
              © {new Date().getFullYear()} {brandName(section)}. {t.rights}
            </p>
            {legal && <p className="mt-1">{legal}</p>}
            {settings.contactEmail && (
              <p className="mt-1">
                <a href={`mailto:${settings.contactEmail}`} className="underline underline-offset-4">
                  {settings.contactEmail}
                </a>
              </p>
            )}
          </div>
          <SectionSwitcher section={section} translations={translations} />
        </div>
      </div>
    </footer>
  );
}

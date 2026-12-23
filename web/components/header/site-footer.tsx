import Link from 'next/link';
import { SECTIONS, pathFor, type Route, type SectionCode, type Translation } from '@siyaha/seo-core';
import { dictionary } from '@/lib/i18n';
import { SECTION_LABELS } from '@/lib/section-labels';
import { siteSettings } from '@/lib/settings';
import { enabledSections, siteIndexable } from '@/lib/site';
import { Logo } from './logo';
import { brandName } from './site-header';

/** Links to the same page in other sections when it exists there, otherwise to that section's home. */
function SectionSwitcher({ section, translations }: SiteFooterProps) {
  return enabledSections()
    .filter((code) => code !== section)
    .map((code) => (
      <Link
        key={code}
        href={translations.find((item) => item.section === code)?.path ?? pathFor(code, { type: 'home' })}
        hrefLang={SECTIONS[code].hreflang}
        lang={SECTIONS[code].language}
        style={{ fontFamily: 'system-ui, sans-serif' }}
        className="font-semibold underline underline-offset-4"
      >
        {SECTION_LABELS[code]}
      </Link>
    ));
}

interface SiteFooterProps {
  readonly section: SectionCode;
  readonly translations: readonly Translation[];
}

export function SiteFooter({ section, translations }: SiteFooterProps) {
  const t = dictionary(section);
  const link = (label: string, route: Route) => ({ label, path: pathFor(section, route) });
  const columns = [
    [
      link(t.tours, { type: 'toursIndex' }),
      link(t.packages, { type: 'packages' }),
      link(t.itineraries, { type: 'itinerariesIndex' }),
      link(t.planTrip, { type: 'planYourTrip' }),
    ],
    [
      link(t.attractions, { type: 'attractionsIndex' }),
      link(t.map, { type: 'mapIndex' }),
      link(t.history, { type: 'historyIndex' }),
      link(t.guide, { type: 'guideIndex' }),
    ],
    [
      link(t.aboutUs, { type: 'static', page: 'about' }),
      link(t.contact, { type: 'static', page: 'contact' }),
      link(t.questions, { type: 'static', page: 'faq' }),
      link(t.privacy, { type: 'legal', slug: 'privacy' }),
    ],
  ];
  const settings = siteSettings();
  const legal = SECTIONS[section].dir === 'rtl' ? settings.legalLineAr : settings.legalLine;
  return (
    <footer className="mt-20 bg-[#132029] text-white">
      <div className="mx-auto max-w-page px-4 pb-8 pt-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_3fr]">
          <div>
            <Logo name={brandName(section)} />
            <p className="mt-4 max-w-xs leading-relaxed text-[#b9c6cc]">{t.heroText}</p>
          </div>
          <nav aria-label={t.navMenu} className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3">
            {columns.map((links) => (
              <ul key={links[0]?.path}>
                {links.map((item) => (
                  <li key={item.path}>
                    <Link href={item.path} className="block py-1.5 underline-offset-4 hover:underline">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </nav>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-sm text-[#b9c6cc]">
          <div>
            <p>
              © {new Date().getFullYear()} {brandName(section)}. {t.rights}
              {!siteIndexable() && ` ${t.draftNotice}`}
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

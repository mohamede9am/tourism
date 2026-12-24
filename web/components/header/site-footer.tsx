import Link from 'next/link';
import { SECTIONS, pathFor, type SectionCode, type Translation } from '@siyaha/seo-core';
import { WhatsAppButton } from '@/components/blocks';
import { dictionary } from '@/lib/i18n';
import { navigation } from '@/lib/navigation';
import { SECTION_LABELS } from '@/lib/section-labels';
import { siteSettings } from '@/lib/settings';
import { enabledSections, siteIndexable } from '@/lib/site';
import { FooterSkyline } from './footer-skyline';
import { Logo } from './logo';
import { brandName } from './site-header';
import './footer.css';

interface SiteFooterProps {
  readonly section: SectionCode;
  readonly translations: readonly Translation[];
}

/** Links to the same page in other sections when it exists there, otherwise to that section's home. */
function SectionSwitcher({ section, translations }: SiteFooterProps) {
  return (
    <ul className="footer-languages">
      {enabledSections().map((code) => (
        <li key={code}>
          <Link
            prefetch={false}
            href={translations.find((item) => item.section === code)?.path ?? pathFor(code, { type: 'home' })}
            hrefLang={SECTIONS[code].hreflang}
            lang={SECTIONS[code].language}
            aria-current={code === section ? 'true' : undefined}
            style={{ fontFamily: 'system-ui, sans-serif' }}
          >
            {SECTION_LABELS[code]}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function LegalLines({ section }: { section: SectionCode }) {
  const t = dictionary(section);
  const settings = siteSettings();
  const legal = SECTIONS[section].dir === 'rtl' ? settings.legalLineAr : settings.legalLine;
  return (
    <div>
      <p>
        © {new Date().getFullYear()} {brandName(section)}. {t.rights}
      </p>
      {!siteIndexable() && <p className="mt-1">{t.draftNotice}</p>}
      {legal && <p className="mt-1">{legal}</p>}
      {settings.contactEmail && (
        <a href={`mailto:${settings.contactEmail}`} className="inline-block py-2 underline underline-offset-4">
          {settings.contactEmail}
        </a>
      )}
    </div>
  );
}

/** The end of every page: one last invitation under the city's skyline, then every section of the site. */
export function SiteFooter({ section, translations }: SiteFooterProps) {
  const t = dictionary(section);
  const home = pathFor(section, { type: 'home' });
  return (
    <footer className="footer">
      <div className="footer-call">
        <p className="footer-title">{t.seeYou}</p>
        <p className="mt-3 text-lg leading-relaxed text-[#e6dff0]">{t.seeYouText}</p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link prefetch={false} href={`${home}#build`} className="gold-button">
            {t.navBuild}
          </Link>
          <WhatsAppButton section={section} subject={brandName(section)} path={home} />
        </div>
      </div>
      <FooterSkyline />
      <div className="footer-foot">
        <nav aria-label={t.navFooter} className="footer-links">
          {navigation(section).map((group) => (
            <section key={group.id}>
              <h2>{group.title}</h2>
              <ul>
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link prefetch={false} href={link.href}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </nav>
        <div className="footer-end">
          <Link prefetch={false} href={home} aria-label={`${brandName(section)}, ${t.home}`}>
            <Logo name={brandName(section)} />
          </Link>
          <SectionSwitcher section={section} translations={translations} />
          <LegalLines section={section} />
        </div>
      </div>
    </footer>
  );
}

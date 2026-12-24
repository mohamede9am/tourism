import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pathFor, type Route, type SectionCode } from '@siyaha/seo-core';
import type { Photo } from '@/lib/content/images';
import { PEOPLE } from '@/lib/content/images-people';
import { staticPage } from '@/lib/content/repository';
import type { StaticPage } from '@/lib/content/types';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';
import { backdropOf } from '@/lib/scenes';
import { pageMetadata } from '@/lib/seo';
import { enabledSections } from '@/lib/site';
import { Faq, WhatsAppButton } from './blocks';
import { HowItWorks } from './home/sections';
import { People } from './real/people';
import { PageShell } from './page-shell';

type Params = Promise<{ section: string }>;

/** The pages about us open on the city's people. */
const PHOTOS: Partial<Record<StaticPage['id'], Photo>> = { about: PEOPLE.market, contact: PEOPLE.bridge };

const routeOf = (id: StaticPage['id']): Route =>
  id === 'privacy' ? { type: 'legal', slug: 'privacy' } : { type: 'static', page: id };

const load = async (params: Params, id: StaticPage['id']) => {
  const section = requireSection((await params).section);
  const page = staticPage(section, id);
  if (!page) notFound();
  const route = routeOf(id);
  const translations = enabledSections()
    .filter((code) => staticPage(code, id))
    .map((code) => ({ section: code, path: pathFor(code, route) }));
  return { section, page, route, path: pathFor(section, route), translations };
};

export const staticMetadata = async (params: Params, id: StaticPage['id']): Promise<Metadata> => {
  const { section, page, path, translations } = await load(params, id);
  return pageMetadata({ section, path, title: page.text.title, description: page.text.description, translations });
};

/** The pages a visitor opens to reach us or to be sure of us: the way to write to us is in the opening itself. */
function Actions({ section, name, path }: { section: SectionCode; name: string; path: string }) {
  const t = dictionary(section);
  return (
    <div className="page-opening-actions">
      <Link href={`${pathFor(section, { type: 'planYourTrip' })}#request`} className="gold-button">
        {t.contactForm}
      </Link>
      <WhatsAppButton section={section} subject={name} path={path} />
    </div>
  );
}

/** About, contact and questions share one frame: a heading, a few paragraphs, questions if any, and WhatsApp. */
export async function StaticPageView({ params, id }: { params: Params; id: StaticPage['id'] }) {
  const { section, page, route, path, translations } = await load(params, id);
  const t = dictionary(section);
  return (
    <PageShell
      section={section}
      translations={translations}
      narrow
      crumbs={[
        { name: t.home, path: pathFor(section, { type: 'home' }) },
        { name: page.text.name, path },
      ]}
      intro={{
        title: page.text.title,
        backdrop: backdropOf(route.type),
        photo: PHOTOS[id],
        ...(id === 'contact' ? { text: t.contactLead } : {}),
        ...(id === 'privacy' ? {} : { after: <Actions section={section} name={page.text.name} path={path} /> }),
      }}
    >
      {page.text.paragraphs.map((paragraph) => (
        <p key={paragraph} className="mt-4 text-lg leading-relaxed">
          {paragraph}
        </p>
      ))}
      {id === 'about' && <People section={section} />}
      {id === 'contact' && (
        <section className="mt-10">
          <h2 className="mb-4 text-2xl font-semibold">{t.howItWorks}</h2>
          <HowItWorks section={section} />
        </section>
      )}
      <Faq section={section} items={page.text.faq} />
    </PageShell>
  );
}

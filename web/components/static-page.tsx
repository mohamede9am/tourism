import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pathFor, type Route } from '@siyaha/seo-core';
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
      intro={{ title: page.text.title, backdrop: backdropOf(route.type), photo: PHOTOS[id] }}
    >
      {page.text.paragraphs.map((paragraph) => (
        <p key={paragraph} className="mt-4 text-lg leading-relaxed">
          {paragraph}
        </p>
      ))}
      {id === 'about' && <People section={section} />}
      <Faq section={section} items={page.text.faq} />
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <WhatsAppButton section={section} subject={page.text.name} path={path} />
        <Link
          href={pathFor(section, { type: 'planYourTrip' })}
          className="rounded-full border border-line bg-paper px-5 py-3 font-medium hover:border-ink"
        >
          {t.planTrip}
        </Link>
      </div>
    </PageShell>
  );
}

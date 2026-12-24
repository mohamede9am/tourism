import Link from 'next/link';
import { pathFor } from '@siyaha/seo-core';
import { SiteHeader } from '@/components/header/site-header';
import { enabledSections } from '@/lib/site';

/**
 * Next gives a not-found page no route parameters, so it cannot know which language was asked for. It answers in
 * every open language instead, each with the way back to that language's tours and home page.
 */
const COPY = {
  en: {
    dir: 'ltr',
    title: 'This page is not here',
    text: 'The address may be mistyped, or the page has moved.',
    home: 'Home',
    tours: 'See the tours',
    map: 'Map',
    search: 'Search the site',
  },
  ar: {
    dir: 'rtl',
    title: 'هذه الصفحة غير موجودة',
    text: 'ربما كُتب العنوان خطأ، أو نُقلت الصفحة.',
    home: 'الرئيسية',
    tours: 'شاهد الجولات',
    map: 'الخريطة',
    search: 'ابحث في الموقع',
  },
  de: {
    dir: 'ltr',
    title: 'Diese Seite gibt es hier nicht',
    text: 'Vielleicht ist die Adresse falsch geschrieben, oder die Seite ist umgezogen.',
    home: 'Startseite',
    tours: 'Touren ansehen',
    map: 'Karte',
    search: 'Website durchsuchen',
  },
} as const;

export default function NotFound() {
  const sections = enabledSections().filter((section): section is keyof typeof COPY => section in COPY);
  return (
    <>
      {sections[0] && <SiteHeader section={sections[0]} translations={[]} over={false} />}
      <main className="mx-auto grid max-w-page gap-6 px-4 pb-16 pt-28 md:grid-cols-2">
        {sections.map((section, index) => {
          const copy = COPY[section];
          const Heading = index === 0 ? 'h1' : 'h2';
          return (
            <section
              key={section}
              lang={section}
              dir={copy.dir}
              className="rounded-2xl border border-line bg-paper p-8"
            >
              <Heading className="text-3xl font-semibold">{copy.title}</Heading>
              <p className="mt-3 text-muted">{copy.text}</p>
              <ul className="mt-6 flex flex-wrap gap-3">
                <li>
                  <Link
                    href={pathFor(section, { type: 'toursIndex' })}
                    className="inline-flex rounded-full bg-accent px-5 py-3 font-medium text-paper"
                  >
                    {copy.tours}
                  </Link>
                </li>
                <li>
                  <Link
                    href={pathFor(section, { type: 'mapIndex' })}
                    className="inline-flex rounded-full border border-line px-5 py-3 font-medium"
                  >
                    {copy.map}
                  </Link>
                </li>
                <li>
                  <Link
                    href={pathFor(section, { type: 'search' })}
                    className="inline-flex rounded-full border border-line px-5 py-3 font-medium"
                  >
                    {copy.search}
                  </Link>
                </li>
                <li>
                  <Link
                    href={pathFor(section, { type: 'home' })}
                    className="inline-flex rounded-full border border-line px-5 py-3 font-medium"
                  >
                    {copy.home}
                  </Link>
                </li>
              </ul>
            </section>
          );
        })}
      </main>
    </>
  );
}

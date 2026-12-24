import Link from 'next/link';
import type { SectionCode } from '@siyaha/seo-core';
import { PhotoImage } from '@/components/photo';
import { PEOPLE, type PersonPhotoId } from '@/lib/content/images-people';
import { dictionary } from '@/lib/i18n';
import { inLanguage, type Language } from '@/lib/language';
import './real.css';

type Words = Readonly<Record<Language, string>>;

/** What each print says under it: what is in the picture, in a few words, and nothing about who the person is. */
const PRINTS: readonly { readonly id: PersonPhotoId; readonly says: Words }[] = [
  { id: 'cameleer', says: { en: 'At the foot of the pyramid', ar: 'عند سفح الهرم', de: 'Am Fuß der Pyramide' } },
  { id: 'market', says: { en: 'Market day', ar: 'يوم سوق', de: 'Markttag' } },
  { id: 'weaver', says: { en: 'At the loom', ar: 'على النول', de: 'Am Webstuhl' } },
  { id: 'bridge', says: { en: 'Talk by the Nile', ar: 'حديث على النيل', de: 'Gespräch am Nil' } },
  {
    id: 'rider',
    says: { en: 'The best seat on the plateau', ar: 'أحلى مقعد في الهضبة', de: 'Der beste Platz auf dem Plateau' },
  },
  { id: 'morning', says: { en: 'Before the shops open', ar: 'قبل أن تفتح المحال', de: 'Bevor die Läden öffnen' } },
];

/** Real faces among the drawings: a handful of prints laid out on a table. On a phone they are swiped through. */
export function People({ section, href }: { section: SectionCode; href?: string }) {
  const t = dictionary(section);
  return (
    <section className="mt-20 sm:mt-28">
      <h2 className="home-title">{t.peopleTitle}</h2>
      <p className="mt-3 max-w-prose text-muted">{t.peopleText}</p>
      {/* On a phone the row is swiped, so the keyboard has to reach it too. */}
      <ul className="prints" tabIndex={0} aria-label={t.peopleTitle}>
        {PRINTS.map(({ id, says }) => (
          <li key={id} data-print={id}>
            <figure>
              <PhotoImage photo={PEOPLE[id]} section={section} sizes="(min-width: 768px) 360px, 68vw" />
              <figcaption>{inLanguage(section, says)}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {href && (
        <Link href={href} className="mt-6 inline-block py-2 font-semibold text-accent underline underline-offset-4">
          {t.peopleLink}
        </Link>
      )}
    </section>
  );
}

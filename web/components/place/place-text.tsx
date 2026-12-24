import type { ReactNode } from 'react';
import { SECTIONS, type SectionCode } from '@siyaha/seo-core';
import { ArticleBody } from '@/components/article/body';
import { RichText } from '@/components/rich-text';
import type { Attraction } from '@/lib/content/types';
import { dictionary } from '@/lib/i18n';
import { inLanguage } from '@/lib/language';

interface PlaceTextProps {
  readonly section: SectionCode;
  readonly text: NonNullable<Attraction['t'][SectionCode]>;
  readonly verified: Attraction['verified'];
  /** The line that names the tour which visits this place. It goes after the first third of the sections. */
  readonly cta: ReactNode;
}

/**
 * The words of a place page in reading order: the opening paragraphs, which answer what the place is; the table of
 * facts, with the day its hours were read; then what to see, tickets and hours, and how to visit, each under its own
 * heading with its figures.
 */
export function PlaceText({ section, text, verified, cta }: PlaceTextProps) {
  const t = dictionary(section);
  const { language } = SECTIONS[section];
  const checkedBy =
    verified &&
    inLanguage(section, {
      en: verified.source,
      ...(verified.sourceAr ? { ar: verified.sourceAr } : {}),
      ...(verified.sourceDe ? { de: verified.sourceDe } : {}),
    });
  const formatDate = new Intl.DateTimeFormat(language, { dateStyle: 'long' });
  return (
    <>
      {text.body.map((paragraph) => (
        <p key={paragraph} className="mt-4 leading-relaxed">
          <RichText section={section} text={paragraph} />
        </p>
      ))}
      {text.facts.length > 0 && (
        <dl className="mt-6 divide-y divide-line rounded-2xl border border-line bg-paper">
          {text.facts.map((fact) => (
            <div key={fact.label} className="flex justify-between gap-4 px-4 py-3">
              <dt className="shrink-0 text-muted">{fact.label}</dt>
              <dd className="text-end font-medium">{fact.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {verified && (
        <p className="mt-2 text-sm text-muted">
          {t.lastChecked}: {formatDate.format(new Date(verified.at))} · {checkedBy}
        </p>
      )}
      <ArticleBody section={section} sections={text.sections ?? []} breaks={[]} cta={cta} />
    </>
  );
}

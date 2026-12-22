import Link from 'next/link';
import { pathFor, type SectionCode } from '@siyaha/seo-core';
import { listMapThemes } from '@/lib/content/repository';
import { dictionary } from '@/lib/i18n';

/** The themed maps a place appears on. Renders nothing for a place on none. */
export function ThemeLinks({ section, themeIds }: { section: SectionCode; themeIds: readonly string[] }) {
  const themes = listMapThemes(section).filter((theme) => themeIds.includes(theme.id));
  if (themes.length === 0) return null;
  return (
    <ul aria-label={dictionary(section).mapThemes} className="mt-4 flex flex-wrap gap-2">
      {themes.map((theme) => (
        <li key={theme.id}>
          <Link
            href={pathFor(section, { type: 'mapTheme', slug: theme.text.slug })}
            className="inline-flex rounded-full border border-line bg-paper px-4 py-2 text-sm hover:border-ink"
          >
            {theme.text.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}

import Link from 'next/link';

export interface HeaderLanguage {
  readonly code: string;
  readonly hrefLang: string;
  readonly name: string;
  readonly short: string;
  readonly href: string;
}

/** The same page in the other languages. `long` writes the language's whole name whatever the window. */
export function Languages({ languages, long = false }: { languages: readonly HeaderLanguage[]; long?: boolean }) {
  return languages.map((item) => (
    <Link
      prefetch={false}
      key={item.code}
      href={item.href}
      hrefLang={item.hrefLang}
      lang={item.code}
      aria-label={long ? item.name : `${item.short}, ${item.name}`}
      className="header-language"
    >
      <span className={long ? undefined : 'header-long'}>{item.name}</span>
      {!long && <span className="header-short">{item.short}</span>}
    </Link>
  ));
}

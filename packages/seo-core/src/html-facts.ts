import type { PageFacts } from './audit';

/**
 * The facts the page audit needs, read from a page's HTML. Our own pages are the only input, and their markup is
 * regular, so patterns are enough and no HTML parser is shipped.
 */
export interface HtmlFacts {
  readonly title: string;
  readonly description: string;
  readonly h1Count: number;
  readonly canonical: string;
  readonly hreflang: Readonly<Record<string, string>>;
  readonly language: string;
  readonly noindex: boolean;
  readonly wordCount: number;
  readonly imagesWithoutAlt: number;
  /** Addresses on the same site, without what follows `?` or `#`, each once. */
  readonly links: readonly string[];
}

const ENTITIES: Readonly<Record<string, string>> = {
  '&amp;': '&',
  '&quot;': '"',
  '&#x27;': "'",
  '&#39;': "'",
  '&lt;': '<',
  '&gt;': '>',
  '&nbsp;': ' ',
};
const decode = (text: string): string =>
  text.replace(/&(?:amp|quot|#x27|#39|lt|gt|nbsp);/g, (entity) => ENTITIES[entity] ?? '');
const first = (html: string, pattern: RegExp): string => decode(pattern.exec(html)?.[1] ?? '').trim();

/** One spelling per address, so a link written in Arabic letters equals the same link percent-encoded. */
export const sameAddress = (url: string, base: string): string => {
  try {
    const parsed = new URL(url, base);
    return `${parsed.origin}${decodeURI(parsed.pathname).replace(/\/+$/, '')}`;
  } catch {
    return url;
  }
};

const textOf = (html: string): string =>
  html.replace(/<(script|style|svg|noscript|template)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ');

export const readHtml = (html: string, url: string): HtmlFacts => {
  const { origin } = new URL(url);
  const main = /<main[\s>][\s\S]*<\/main>/i.exec(html)?.[0] ?? html;
  const tags = html.match(/<link rel="alternate"[^>]*>/gi) ?? [];
  const hreflang = tags.flatMap((tag) => {
    const lang = first(tag, /hreflang="([^"]+)"/i);
    return lang ? [[lang, sameAddress(first(tag, /href="([^"]+)"/i), url)]] : [];
  });
  const links = [...html.matchAll(/<a\s[^>]*href="([^"]+)"/gi)]
    .map((match) => decode(match[1] ?? ''))
    .filter((href) => href.startsWith('/') || href.startsWith(origin))
    .map((href) => sameAddress(href, url));
  return {
    title: first(html, /<title>([^<]*)<\/title>/i),
    description: first(html, /<meta name="description" content="([^"]*)"/i),
    h1Count: (html.match(/<h1[\s>]/gi) ?? []).length,
    canonical: sameAddress(first(html, /<link rel="canonical" href="([^"]+)"/i), url),
    hreflang: Object.fromEntries(hreflang) as Record<string, string>,
    language: first(html, /<html[^>]*\slang="([^"]+)"/i),
    noindex: /<meta name="robots" content="[^"]*noindex/i.test(html),
    wordCount: textOf(main).split(/\s+/).filter(Boolean).length,
    imagesWithoutAlt: (main.match(/<img\b[^>]*>/gi) ?? []).filter((tag) => !/\salt=/i.test(tag)).length,
    links: [...new Set(links)],
  };
};

const ARTICLE = /^\/[a-z]{2}\/(?:guide|history)\/(?!topics\/)[^/]+$/;
const TOUR_LINK = /^\/[a-z]{2}\/tours\/[^/]+$/;
/** An article is read for its words; a list page only has to say what it lists. */
const MIN_WORDS = { article: 350, other: 80 } as const;

/** Every crawled page as the facts `auditPage` reads, with links counted across the whole set. */
export const auditFacts = (pages: ReadonlyMap<string, HtmlFacts>): PageFacts[] => {
  const incoming = new Map<string, number>();
  for (const [url, page] of pages)
    for (const link of page.links) if (link !== url) incoming.set(link, (incoming.get(link) ?? 0) + 1);
  const alternatesOf = Object.fromEntries([...pages].map(([url, page]) => [url, page.hreflang]));
  return [...pages].map(([url, page]) => {
    const isArticle = ARTICLE.test(new URL(url).pathname);
    const own = Object.entries(page.hreflang).find(([lang, target]) => lang !== 'x-default' && target === url)?.[0];
    return {
      url,
      title: page.title,
      description: page.description,
      h1Count: page.h1Count,
      canonical: page.canonical,
      hreflang: page.hreflang,
      ownHreflang: own ?? page.language,
      alternatesOf,
      wordCount: page.wordCount,
      imagesWithoutAlt: page.imagesWithoutAlt,
      internalLinksOut: page.links.length,
      internalLinksIn: incoming.get(url) ?? 0,
      requiresCallToAction: isArticle,
      hasCallToAction: page.links.some((link) => TOUR_LINK.test(new URL(link).pathname)),
      minWords: isArticle ? MIN_WORDS.article : MIN_WORDS.other,
    };
  });
};

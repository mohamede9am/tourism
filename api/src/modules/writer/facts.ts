import type { ResearchAnswer } from './ai.types';

/** One thing the article may say, and where it was read. */
export interface Fact {
  readonly id: number;
  readonly text: string;
  readonly urls: readonly string[];
}

export interface Source {
  readonly label: string;
  readonly url: string;
}

export interface Dossier {
  readonly facts: readonly Fact[];
  readonly sources: readonly Source[];
}

type FetchLike = (url: string, init: RequestInit) => Promise<Response>;

/** Google hands out its search results as links of its own that lead to the page. */
const SEARCH_LINK_HOST = 'vertexaisearch.cloud.google.com';
/** Places anyone can write anything: fine to read, not something a history page can rest on. */
const WEAK = /(?:^|\.)(?:facebook|instagram|tiktok|x|twitter|reddit|quora|pinterest|youtube)\.com$/;

const asPage = (value: string | null): string | null => {
  try {
    const url = new URL(value ?? '');
    return url.protocol === 'https:' && !WEAK.test(url.hostname) && url.hostname !== SEARCH_LINK_HOST ? url.href : null;
  } catch {
    return null;
  }
};

/** The real page behind a search link. Only Google's own host is asked, and its answer is read, not followed. */
const resolvePage = async (doFetch: FetchLike, link: string): Promise<string | null> => {
  let host = '';
  try {
    host = new URL(link).hostname;
  } catch {
    return null;
  }
  if (host !== SEARCH_LINK_HOST) return asPage(link);
  const response = await doFetch(link, {
    method: 'GET',
    redirect: 'manual',
    signal: AbortSignal.timeout(10_000),
  }).catch(() => null);
  return asPage(response?.headers.get('location') ?? null);
};

/**
 * Turns what the search returned into numbered facts with real addresses. A sentence whose page cannot be named is
 * dropped: the article is written from this list and from nothing else.
 */
export const buildDossier = async (doFetch: FetchLike, answer: ResearchAnswer): Promise<Dossier> => {
  const links = [...new Set(answer.claims.flatMap((claim) => claim.urls))];
  const resolved = new Map<string, string>();
  for (const link of links) {
    const page = await resolvePage(doFetch, link);
    if (page) resolved.set(link, page);
  }
  const seen = new Set<string>();
  const facts = answer.claims.flatMap((claim) => {
    const urls = [...new Set(claim.urls.flatMap((url) => resolved.get(url) ?? []))];
    if (urls.length === 0 || seen.has(claim.text)) return [];
    seen.add(claim.text);
    return [{ text: claim.text, urls }];
  });
  const titles = new Map([...resolved].map(([link, page]) => [page, answer.titles[link] ?? '']));
  return {
    facts: facts.map((fact, index) => ({ ...fact, id: index + 1 })),
    sources: [...titles].map(([url, title]) => ({ url, label: title || new URL(url).hostname })),
  };
};

/** The sources of these facts, each once, in the order they are first needed. */
export const sourcesOf = (dossier: Dossier, factIds: readonly number[]): Source[] => {
  const wanted = new Set(factIds);
  const urls = new Set(dossier.facts.filter((fact) => wanted.has(fact.id)).flatMap((fact) => fact.urls));
  return dossier.sources.filter((source) => urls.has(source.url));
};

const NUMBER = /\d+(?:[.,]\d+)*/g;
const numbersIn = (text: string): string[] =>
  text
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/(\d)[,٬](?=\d{3})/g, '$1')
    .match(NUMBER) ?? [];

/** Numbers a text states that no fact gives: a date, a height or a price the model made up. Small counts pass. */
export const inventedNumbers = (text: string, known: string): string[] => {
  const given = new Set(numbersIn(known));
  // The link codes carry digits of their own ("cairo-2-days"); they are not claims.
  const prose = text.replace(/\[\[[^|\]]*\|?/g, ' ');
  return [...new Set(numbersIn(prose))].filter((number) => Number(number) > 10 && !given.has(number));
};

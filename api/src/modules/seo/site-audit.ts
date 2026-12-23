import { auditFacts, auditPage, blocksPublishing, readHtml, sameAddress, type HtmlFacts } from '@siyaha/seo-core';
import type { FetchLike } from './google-auth';
import type { AuditReport } from './seo.types';
import { fetchText, onSite, sitemapUrls } from './site-pages';

/** Pages read at the same time: quick enough, and light on the server that also serves visitors. */
const PARALLEL = 4;

interface AuditDeps {
  readonly fetch: FetchLike;
  readonly siteUrl: string;
  readonly now: () => Date;
}

const readAll = async (deps: AuditDeps, urls: readonly string[]) => {
  const pages = new Map<string, HtmlFacts>();
  const unreachable: string[] = [];
  const queue = [...urls];
  const worker = async (): Promise<void> => {
    for (let url = queue.shift(); url !== undefined; url = queue.shift()) {
      try {
        const html = await fetchText(deps.fetch, onSite(url, deps.siteUrl));
        pages.set(sameAddress(url, url), readHtml(html, url));
      } catch {
        unreachable.push(url);
      }
    }
  };
  await Promise.all(Array.from({ length: PARALLEL }, worker));
  return { pages, unreachable };
};

/** Reads every page in the sitemap as a search engine would and lists what is wrong with each. */
export const auditSite = async (deps: AuditDeps): Promise<AuditReport> => {
  const { pages, unreachable } = await readAll(deps, await sitemapUrls(deps.fetch, deps.siteUrl));
  const closed = pages.size > 0 && [...pages.values()].every((page) => page.noindex);
  const checked = auditFacts(pages).map((facts) => ({
    url: facts.url,
    title: facts.title,
    issues: [
      ...auditPage(facts),
      ...(!closed && pages.get(facts.url)?.noindex
        ? [{ code: 'noindex_in_sitemap' as const, level: 'error' as const }]
        : []),
    ],
  }));
  const missing = unreachable.map((url) => ({
    url: sameAddress(url, url),
    title: '',
    issues: [{ code: 'page_unreachable' as const, level: 'error' as const }],
  }));
  const found = [...missing, ...checked.filter((page) => page.issues.length > 0)].sort(
    (a, b) =>
      Number(blocksPublishing(b.issues)) - Number(blocksPublishing(a.issues)) || b.issues.length - a.issues.length,
  );
  return { at: deps.now().toISOString(), pages: pages.size + unreachable.length, closed, found };
};

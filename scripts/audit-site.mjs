// Reads every built public page and checks what a search engine and a visitor would trip over.
// Run after `pnpm build`. Errors fail the run; warnings are listed and do not.
// The length limits are the ones in packages/seo-core/src/audit.ts.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import process from 'node:process';
import { URL } from 'node:url';

const TITLE = { min: 30, max: 60 };
const DESCRIPTION = { min: 70, max: 160 };
const root = join(process.cwd(), 'web', '.next', 'server', 'app');
const SECTIONS = ['en', 'ar', 'de', 'ru', 'eg'];

// A page a section does not have is built as its not-found answer. It is not a page, so it is not checked.
const isMissing = (file) => {
  const meta = file.replace(/\.html$/, '.meta');
  return existsSync(meta) && JSON.parse(readFileSync(meta, 'utf8')).status === 404;
};

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : full.endsWith('.html') && !isMissing(full) ? [full] : [];
  });

const decode = (text) =>
  text
    .replace(/&amp;/g, '&')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
const first = (html, pattern) => decode(pattern.exec(html)?.[1] ?? '').trim();
const all = (html, pattern) => [...html.matchAll(pattern)].map((match) => decode(match[1]));
const pathOf = (url) => {
  try {
    return decodeURI(new URL(url, 'http://site.invalid').pathname).replace(/\/+$/, '') || '/';
  } catch {
    return url;
  }
};
const length = (text) => Array.from(text).length;

const readPage = (file) => {
  const html = readFileSync(file, 'utf8');
  const path = `/${relative(root, file)
    .replace(/\.html$/, '')
    .split('\\')
    .join('/')}`;
  const hreflang = Object.fromEntries(
    [...html.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/gi)].map((m) => [
      m[1],
      pathOf(decode(m[2])),
    ]),
  );
  return {
    path,
    title: first(html, /<title>([^<]*)<\/title>/),
    description: first(html, /<meta name="description" content="([^"]*)"/),
    headings: [...html.matchAll(/<h([1-6])[ >]/g)].map((match) => Number(match[1])),
    h1: all(html, /(<h1[\s>])/g).length,
    canonical: pathOf(first(html, /<link rel="canonical" href="([^"]+)"/)),
    hreflang,
    jsonLd: all(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
    links: [...new Set(all(html, /<a [^>]*href="(\/[^"#?]*)/g).map(pathOf))],
    shareImage: pathOf(first(html, /<meta property="og:image" content="([^"]+)"/)),
    twitterCard: first(html, /<meta name="twitter:card" content="([^"]+)"/),
    isArticle: /^\/[a-z]{2}\/(history|guide)\/(?!topics\/)[^/]+$/.test(path),
    hasTourLink: /href="\/[a-z]{2}\/tours\/[^"]+"/.test(html),
    hasSources: /whc\.unesco\.org|rel="noopener"/.test(html),
  };
};

const pages = walk(root)
  .map(readPage)
  .filter((page) => SECTIONS.includes(page.path.split('/')[1]));
const byPath = new Map(pages.map((page) => [page.path, page]));
const errors = [];
const warnings = [];
const report = (list, page, message) => list.push(`${page.path}: ${message}`);

const checkText = (page) => {
  if (!page.title) report(errors, page, 'no title');
  else if (length(page.title) > TITLE.max) report(warnings, page, `title is ${length(page.title)} characters`);
  if (!page.description) report(errors, page, 'no meta description');
  else if (length(page.description) < DESCRIPTION.min || length(page.description) > DESCRIPTION.max)
    report(warnings, page, `description is ${length(page.description)} characters`);
  if (page.h1 !== 1) report(errors, page, `${page.h1} h1 elements`);
};

const checkLinks = (page) => {
  if (page.canonical !== page.path) report(errors, page, `canonical points at ${page.canonical}`);
  for (const [lang, target] of Object.entries(page.hreflang)) {
    const other = byPath.get(target);
    if (!other) report(errors, page, `hreflang ${lang} points at a page that was not built: ${target}`);
    else if (!Object.values(other.hreflang).includes(page.path))
      report(errors, page, `hreflang ${lang} is not returned by ${target}`);
  }
  for (const link of page.links) {
    const isPage = SECTIONS.includes(link.split('/')[1]);
    if (isPage && !byPath.has(link)) report(errors, page, `links to a page that was not built: ${link}`);
  }
};

const checkData = (page) => {
  for (const block of page.jsonLd) {
    try {
      JSON.parse(block);
    } catch {
      report(errors, page, 'structured data is not valid JSON');
    }
  }
  if (page.description.endsWith('…')) report(warnings, page, 'description is cut mid-sentence');
  if (page.headings.some((level, index) => index > 0 && level - page.headings[index - 1] > 1))
    report(errors, page, `heading levels skip: ${page.headings.join(' ')}`);
  if (!page.shareImage) report(errors, page, 'no og:image');
  else if (!existsSync(join(root, `${page.shareImage}.body`)))
    report(errors, page, `og:image was not built: ${page.shareImage}`);
  if (page.twitterCard !== 'summary_large_image') report(errors, page, 'no large Twitter card');
  if (page.isArticle && !page.hasTourLink) report(errors, page, 'article has no link to a tour');
  if (page.isArticle && !page.hasSources) report(errors, page, 'article lists no sources');
};

for (const page of pages) {
  checkText(page);
  checkLinks(page);
  checkData(page);
}

/** Two pages with the same title or description compete with each other in search results. */
const duplicates = (field) => {
  const seen = new Map();
  for (const page of pages) seen.set(page[field], [...(seen.get(page[field]) ?? []), page.path]);
  for (const [value, paths] of seen)
    if (value && paths.length > 1)
      warnings.push(`same ${field} on ${paths.length} pages: ${paths.slice(0, 3).join(', ')}`);
};
duplicates('title');
duplicates('description');

const incoming = new Set(pages.flatMap((page) => page.links));
for (const page of pages) if (!incoming.has(page.path)) report(warnings, page, 'no page links here');

for (const line of warnings) process.stdout.write(`warning  ${line}\n`);
for (const line of errors) process.stderr.write(`error    ${line}\n`);
process.stdout.write(`\n${pages.length} pages checked: ${errors.length} error(s), ${warnings.length} warning(s).\n`);
if (pages.length === 0) throw new Error('No built pages found: run `pnpm build` first.');
if (errors.length > 0) process.exit(1);

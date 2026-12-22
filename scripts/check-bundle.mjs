// Fails when the first-load JavaScript of a public page passes the limit in CLAUDE.md (rule 12).
// Run after `pnpm build`. The dashboard is private and is not held to this limit.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import process from 'node:process';
import { gzipSync } from 'node:zlib';

const LIMIT_KB = 130;
const root = join(process.cwd(), 'web', '.next');
const manifest = JSON.parse(readFileSync(join(root, 'app-build-manifest.json'), 'utf8'));

const sizes = new Map();
const gzipKb = (file) => {
  if (!sizes.has(file)) sizes.set(file, gzipSync(readFileSync(join(root, file))).length / 1024);
  return sizes.get(file);
};

const pages = Object.entries(manifest.pages)
  .filter(([page]) => page.endsWith('/page') && !page.startsWith('/dashboard'))
  .map(([page, files]) => ({
    page,
    kb: files.filter((file) => file.endsWith('.js')).reduce((total, file) => total + gzipKb(file), 0),
  }))
  .sort((a, b) => b.kb - a.kb);

for (const { page, kb } of pages) process.stdout.write(`${kb.toFixed(1).padStart(7)} kB  ${page}\n`);
const over = pages.filter(({ kb }) => kb > LIMIT_KB);
if (pages.length === 0) throw new Error('No public pages found: run `pnpm build` first.');
if (over.length > 0) {
  process.stderr.write(`\n${over.length} public page(s) over ${LIMIT_KB} kB of first-load JavaScript.\n`);
  process.exit(1);
}
process.stdout.write(`\nAll ${pages.length} public page types are under ${LIMIT_KB} kB.\n`);

// Copies the photos in web/lib/content/images.ts from Wikimedia Commons into web/public/images/places, at the three
// widths the pages use, and lists them in web/lib/content/generated/images.json so the site serves its own copies.
// Run it once on a machine with open internet access, then commit the files. Usage: pnpm fetch:images
import { Buffer } from 'node:buffer';
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import process from 'node:process';
import { setTimeout as sleep } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';

/* global fetch */

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'web');
const target = join(root, 'public', 'images', 'places');
const WIDTHS = [500, 960, 1920];
const PAUSE_MS = 3000; // Commons refuses bursts, so one file at a time with a pause.
const AGENT = 'SiyahaImageFetch/1.0 (site build; contact via the site)';

const registry = readFileSync(join(root, 'lib', 'content', 'images.ts'), 'utf8');
const files = [...registry.matchAll(/photo\(\s*'((?:[^'\\]|\\.)+\.jpe?g)'/gi)].map((match) => match[1]);

// The same naming rule as `hostedName` in images.ts.
const hostedName = (file, width) =>
  `${file
    .toLowerCase()
    .replace(/\.[a-z]+$/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60)}-${width}.jpg`;

mkdirSync(target, { recursive: true });

const done = [];
for (const file of files) {
  let complete = true;
  for (const width of WIDTHS) {
    const path = join(target, hostedName(file, width));
    if (existsSync(path)) continue;
    const url = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file.replace(/ /g, '_'))}?width=${width}`;
    const response = await fetch(url, { headers: { 'User-Agent': AGENT } });
    if (!response.ok) {
      process.stderr.write(`Skipped ${file} at ${width}: the server answered ${response.status}\n`);
      complete = false;
      break;
    }
    writeFileSync(path, Buffer.from(await response.arrayBuffer()));
    await sleep(PAUSE_MS);
  }
  if (complete) done.push(file);
}

writeFileSync(join(root, 'lib', 'content', 'generated', 'images.json'), `${JSON.stringify(done, null, 2)}\n`);
process.stdout.write(`${done.length} of ${files.length} photos are now served from the site.\n`);

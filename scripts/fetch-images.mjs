// Copies the photos in every web/lib/content/images*.ts file into web/public/images/places as WebP at the four
// widths the pages use, and lists them in web/lib/content/generated/images.json so the site serves its own copies:
// no other host is contacted for a picture, and the files are small. A photo that is already there is left alone.
// Run it after adding photos, then commit the files. Usage: pnpm fetch:images
import { Buffer } from 'node:buffer';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import process from 'node:process';
import { setTimeout as sleep } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

/* global fetch */

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'web');
const target = join(root, 'public', 'images', 'places');
// The widths in `PHOTO_WIDTHS` of images.ts, each with the quality that keeps it sharp at its size.
const RENDITIONS = [
  { width: 480, quality: 68 },
  { width: 768, quality: 66 },
  { width: 1080, quality: 62 },
  { width: 1440, quality: 58 },
];
// Commons refuses bursts, so its files come one at a time with a pause. Unsplash's image host does not mind.
const PAUSE_MS = { commons: 3000, unsplash: 100 };
const AGENT = 'SiyahaImageFetch/1.0 (site build; contact via the site)';

// Every list of photos: images.ts and the files added after it (images-more.ts, images-extra.ts and so on).
const registry = readdirSync(join(root, 'lib', 'content'))
  .filter((name) => /^images(-[a-z0-9-]+)?\.ts$/.test(name))
  .sort()
  .map((name) => readFileSync(join(root, 'lib', 'content', name), 'utf8'))
  .join('\n');
const photos = [...registry.matchAll(/(unsplash|commons)\(\s*'((?:[^'\\]|\\.)+)'/g)].map((match) => ({
  source: match[1],
  file: match[2],
}));

/** The largest copy the source gives without asking for the original: every rendition is cut from it here. */
const masterUrl = ({ source, file }) =>
  source === 'unsplash'
    ? `https://images.unsplash.com/photo-${file}?w=1600&q=85&fit=crop&fm=jpg`
    : `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file.replace(/ /g, '_'))}?width=1920`;

// The same naming rule as `hostedName` in images.ts.
const hostedName = (file, width) =>
  `${file
    .toLowerCase()
    .replace(/\.[a-z]+$/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60)}-${width}.webp`;

mkdirSync(target, { recursive: true });

const done = [];
for (const photo of photos) {
  const paths = RENDITIONS.map(({ width }) => join(target, hostedName(photo.file, width)));
  if (paths.every((path) => existsSync(path))) {
    done.push(photo.file);
    continue;
  }
  const response = await fetch(masterUrl(photo), { headers: { 'User-Agent': AGENT } });
  if (!response.ok) {
    process.stderr.write(`Skipped ${photo.file}: the server answered ${response.status}\n`);
    continue;
  }
  const master = Buffer.from(await response.arrayBuffer());
  for (const [index, { width, quality }] of RENDITIONS.entries()) {
    const output = await sharp(master).resize({ width, withoutEnlargement: true }).webp({ quality }).toBuffer();
    writeFileSync(paths[index], output);
  }
  done.push(photo.file);
  await sleep(PAUSE_MS[photo.source]);
}

writeFileSync(join(root, 'lib', 'content', 'generated', 'images.json'), `${JSON.stringify(done, null, 2)}\n`);
process.stdout.write(`${done.length} of ${photos.length} photos are now served from the site.\n`);

// Copies the published tours from the catalogue API into the web app, so the site is built from them and its pages
// stay static. Run before `pnpm build` when CATALOG_API_URL is set; with no URL it leaves the sample content in use.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import process from 'node:process';

const target = join(process.cwd(), 'web', 'lib', 'content', 'generated', 'tours.json');
const base = (process.env.CATALOG_API_URL ?? '').replace(/\/+$/, '');

if (!base) {
  process.stdout.write('CATALOG_API_URL is not set: the site keeps its sample tours.\n');
  process.exit(0);
}

/* global fetch */
const fetchPage = async (page) => {
  const response = await fetch(`${base}/api/public/tours?page=${page}&limit=100`);
  if (!response.ok) throw new Error(`The catalogue API answered ${response.status}`);
  return response.json();
};

/** The shape the web app's `Tour` type expects; the API's reference becomes the tour's id. */
const toWebTour = (tour) => ({
  id: tour.ref,
  destinationId: tour.destinationId,
  categoryIds: tour.categoryIds,
  attractionIds: tour.attractionIds,
  durationHours: tour.durationHours,
  guideLanguages: tour.guideLanguages,
  ...(tour.fromPriceMinor === undefined ? {} : { fromPriceMinor: tour.fromPriceMinor }),
  updatedAt: tour.updatedAt,
  t: tour.texts,
});

const tours = [];
for (let page = 1; ; page += 1) {
  const result = await fetchPage(page);
  tours.push(...result.items.map(toWebTour));
  if (tours.length >= result.total || result.items.length === 0) break;
}

// An empty catalogue is almost always a mistake (wrong URL, nothing published yet): refuse to blank the site.
if (tours.length === 0) throw new Error('The catalogue has no published tours; nothing was written.');
writeFileSync(target, `${JSON.stringify(tours, null, 2)}\n`);
process.stdout.write(`Wrote ${tours.length} published tour(s) to ${target}\n`);

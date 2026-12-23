// Copies the published tours and places from the catalogue API into the web app, so the site is built from them
// and its pages stay static. Run before `pnpm build` when CATALOG_API_URL is set; with no URL the sample content
// stays in use.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import process from 'node:process';

const generated = join(process.cwd(), 'web', 'lib', 'content', 'generated');
const base = (process.env.CATALOG_API_URL ?? '').replace(/\/+$/, '');

if (!base) {
  process.stdout.write('CATALOG_API_URL is not set: the site keeps its sample content.\n');
  process.exit(0);
}

/* global fetch */
const fetchAll = async (kind) => {
  const items = [];
  for (let page = 1; ; page += 1) {
    const response = await fetch(`${base}/api/public/${kind}?page=${page}&limit=100`);
    if (!response.ok) throw new Error(`The catalogue API answered ${response.status} for ${kind}`);
    const result = await response.json();
    items.push(...result.items);
    if (items.length >= result.total || result.items.length === 0) return items;
  }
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

/**
 * The shape of the web app's `Attraction`. The catalogue holds a place's name, summary, point and sources; the long
 * text of a place page (body, facts, questions) is filled in by the web app from its own content for the same id.
 */
const toWebPlace = (place) => ({
  id: place.ref,
  destinationId: 'cairo',
  ...(place.latitude === undefined ? {} : { latitude: place.latitude, longitude: place.longitude }),
  themeIds: place.themeIds,
  sources: Object.fromEntries(Object.keys(place.texts).map((section) => [section, place.sources])),
  updatedAt: place.updatedAt,
  t: Object.fromEntries(
    Object.entries(place.texts).map(([section, text]) => [section, { ...text, body: [], facts: [], faq: [] }]),
  ),
});

const write = (name, items) => {
  const target = join(generated, name);
  writeFileSync(target, `${JSON.stringify(items, null, 2)}\n`);
  process.stdout.write(`Wrote ${items.length} item(s) to ${target}\n`);
};

const tours = (await fetchAll('tours')).map(toWebTour);
// An empty catalogue is almost always a mistake (wrong URL, nothing published yet): refuse to blank the site.
// Which tours can be booked online, and from what price. An API without the booking module answers 404: none.
const bookableResponse = await fetch(`${base}/api/public/availability`);
const bookable = bookableResponse.ok ? (await bookableResponse.json()).items : [];
writeFileSync(join(generated, 'bookable.json'), `${JSON.stringify(bookable, null, 2)}\n`);
process.stdout.write(`${bookable.length} tour(s) can be booked online.\n`);

// The reviews travellers wrote and the team published. The site shows no rating until this list has something in it.
const reviewsResponse = await fetch(`${base}/api/public/reviews`);
const reviews = reviewsResponse.ok ? (await reviewsResponse.json()).items : [];
writeFileSync(join(generated, 'reviews.json'), `${JSON.stringify(reviews, null, 2)}\n`);
process.stdout.write(`${reviews.length} published review(s).\n`);

// Settings do not wait for the catalogue: a new name or colour can go live before any tour is published.
// The identity and contact settings, once the owner has saved them. Until then the site keeps its defaults.
const settingsResponse = await fetch(`${base}/api/public/settings`);
if (!settingsResponse.ok) throw new Error(`The API answered ${settingsResponse.status} for settings`);
const { updatedAt, ...settings } = await settingsResponse.json();
writeFileSync(join(generated, 'settings.json'), `${JSON.stringify(updatedAt ? settings : {}, null, 2)}\n`);
process.stdout.write(updatedAt ? 'Wrote the saved settings.\n' : 'No settings saved yet: the defaults stay.\n');

// Articles, packages, photos and redirects also stand on their own: each replaces or adds to what the site ships.
const getJson = async (path) => {
  const response = await fetch(`${base}${path}`);
  if (!response.ok) throw new Error(`The API answered ${response.status} for ${path}`);
  return response.json();
};
const put = (name, value, count) => {
  writeFileSync(join(generated, name), `${JSON.stringify(value, null, 2)}\n`);
  process.stdout.write(`Wrote ${count} item(s) to ${name}\n`);
};

const toWebArticle = ({ ref, texts, contentUpdatedAt, ...article }) => ({
  ...article,
  id: ref,
  updatedAt: contentUpdatedAt,
  t: texts,
});
const articles = (await fetchAll('articles')).map(toWebArticle);
put(
  'articles.json',
  { items: articles, hidden: (await getJson('/api/public/articles/hidden')).items },
  articles.length,
);

const toWebPackage = ({ ref, texts, ...item }) => ({
  ...item,
  id: ref,
  tourIds: [...new Set(item.dayTourIds.filter(Boolean))],
  t: texts,
});
const packages = (await fetchAll('packages')).map(toWebPackage);
put(
  'packages.json',
  { items: packages, hidden: (await getJson('/api/public/packages/hidden')).items },
  packages.length,
);

const { items: redirects } = await getJson('/api/public/redirects');
put('redirects.json', redirects, Object.keys(redirects).length);

// A library photo's files never change, so only the ones not here yet are copied.
const library = await fetchAll('media');
const libraryFolder = join(process.cwd(), 'web', 'public', 'images', 'library');
mkdirSync(libraryFolder, { recursive: true });
for (const { file } of library) {
  if (!/^[a-f0-9]{16}$/.test(file)) throw new Error(`Unexpected photo name: ${file}`);
  for (const width of [480, 768, 1080, 1440]) {
    const target = join(libraryFolder, `${file}-${width}.webp`);
    if (existsSync(target)) continue;
    const response = await fetch(`${base}/api/public/media/files/${file}-${width}.webp`);
    if (!response.ok) throw new Error(`The photo ${file} could not be copied (${response.status})`);
    writeFileSync(target, new Uint8Array(await response.arrayBuffer()));
  }
}
put('library.json', library, library.length);

if (tours.length === 0) throw new Error('The catalogue has no published tours; nothing was written.');
const places = (await fetchAll('attractions')).map(toWebPlace);

// A tour that visits a place the site does not have would lose its map pin and its link without anyone noticing.
if (places.length > 0) {
  const known = new Set(places.map((place) => place.id));
  const missing = [...new Set(tours.flatMap((tour) => tour.attractionIds))].filter((id) => !known.has(id));
  if (missing.length > 0) throw new Error(`Published tours visit places that are not published: ${missing.join(', ')}`);
}

write('tours.json', tours);
// With no published places the site keeps its own.
write('attractions.json', places);

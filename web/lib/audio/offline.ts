/** Must match `public/offline.js`. */
const CACHE = 'audio-stops';

export const canSave = (): boolean => 'serviceWorker' in navigator && 'caches' in window;

export const isSaved = async (recording: string): Promise<boolean> =>
  Boolean(await (await caches.open(CACHE)).match(recording));

/** The site's own scripts, styles and fonts this page has used so far. */
const parts = (): string[] =>
  performance
    .getEntriesByType('resource')
    .map((entry) => entry.name)
    .filter((name) => name.startsWith(window.location.origin) && /\/(_next\/static|fonts)\//.test(name));

const linked = (): string[] => [
  ...[...document.scripts].map((script) => script.src),
  ...[...document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"], link[as="font"]')].map(({ href }) => href),
];

/**
 * Keeps the page, its parts and its recording on the phone. The recording's address says where the site's own files
 * start, so this also works where the site does not live at the root of its domain.
 */
export const savePage = async (recording: string): Promise<void> => {
  const root = recording.slice(0, recording.indexOf('/audio/'));
  await navigator.serviceWorker.register(`${root}/offline.js`);
  const cache = await caches.open(CACHE);
  const extras = new Set([...parts(), ...linked()].filter((url) => url.startsWith(window.location.origin)));
  await Promise.allSettled([...extras].map((url) => cache.add(url)));
  // Without these two there is nothing to play, so the button must not say it is saved. The recording goes last.
  await cache.add(window.location.origin + window.location.pathname);
  await cache.add(recording);
};

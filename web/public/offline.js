// Plays saved audio stops without a connection. It only answers with what the visitor chose to save (the button on
// the page of a stop fills this cache); everything else goes to the network as if this file were not here.
const CACHE = 'audio-stops';
const PATIENCE_MS = 4000;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

const saved = async (request) => (await caches.open(CACHE)).match(request, { ignoreVary: true });

/** A phone's player asks for a recording in pieces. */
const piece = async (response, range) => {
  const body = await response.arrayBuffer();
  const [, from = '', to = ''] = /bytes=(\d*)-(\d*)/.exec(range) ?? [];
  const start = from ? Number(from) : Math.max(body.byteLength - Number(to), 0);
  const end = from && to ? Math.min(Number(to), body.byteLength - 1) : body.byteLength - 1;
  return new Response(body.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': response.headers.get('Content-Type') ?? 'audio/mpeg',
      'Content-Range': `bytes ${start}-${end}/${body.byteLength}`,
      'Content-Length': String(end - start + 1),
      'Accept-Ranges': 'bytes',
    },
  });
};

/** Files whose name changes with their content: the saved copy is as good as the network's, and faster. */
const file = async (request) => {
  const copy = await saved(request.url);
  if (!copy) return fetch(request);
  const range = request.headers.get('range');
  return range ? piece(copy, range) : copy;
};

/** A page comes from the network when it answers in time. */
const page = async (request) => {
  const copy = await saved(request.url.split(/[?#]/)[0]);
  if (!copy) return fetch(request);
  const late = new Promise((resolve) => setTimeout(() => resolve(copy), PATIENCE_MS));
  return Promise.race([fetch(request).catch(() => copy), late]);
};

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const { origin, pathname } = new URL(request.url);
  if (request.method !== 'GET' || origin !== self.location.origin) return;
  if (request.mode === 'navigate') event.respondWith(page(request));
  else if (/\/(audio|fonts|_next\/static)\//.test(pathname)) event.respondWith(file(request));
});

/* Offline support for the BHM Entrepreneurship portal.
 * - On install: precache every page and asset listed in precache.json
 *   (written at build time; large downloads are excluded).
 * - Pages: network first, falling back to the cache when offline.
 * - Assets: cache first.
 * - Downloads (PDF/PPTX): cached the first time a student opens them.
 * Paths are relative to the service worker's scope, so the same file works
 * under a custom domain or a GitHub Pages sub-path.
 */
const SCOPE = self.registration.scope;
const CORE = `bhm-core`;
const RUNTIME = 'bhm-runtime';

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const res = await fetch(new URL('precache.json', SCOPE), { cache: 'no-store' });
    const { version, files } = await res.json();
    const cache = await caches.open(`${CORE}-${version}`);
    // Add in small batches so one failure does not abort the whole install.
    for (let i = 0; i < files.length; i += 20) {
      await Promise.all(files.slice(i, i + 20).map((f) => cache.add(new URL(f, self.location.origin)).catch(() => {})));
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const cores = keys.filter((k) => k.startsWith(CORE)).sort();
    const keep = new Set([RUNTIME]);
    // keep only the newest core cache (the one just installed)
    const res = await fetch(new URL('precache.json', SCOPE), { cache: 'no-store' }).catch(() => null);
    if (res) keep.add(`${CORE}-${(await res.json()).version}`); else if (cores.length) keep.add(cores[cores.length - 1]);
    await Promise.all(keys.filter((k) => !keep.has(k)).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin || !req.url.startsWith(SCOPE)) return;

  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req);
        const copy = fresh.clone();
        caches.open(RUNTIME).then((c) => c.put(req, copy));
        return fresh;
      } catch {
        return (await caches.match(req, { ignoreSearch: true }))
          || (await caches.match(new URL('404.html', SCOPE)))
          || new Response('Offline', { status: 503 });
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const hit = await caches.match(req, { ignoreSearch: true });
    if (hit) return hit;
    const res = await fetch(req);
    if (res.ok && (url.pathname.includes('/downloads/') || url.pathname.includes('/_astro/') || url.pathname.includes('/images/'))) {
      const copy = res.clone();
      caches.open(RUNTIME).then((c) => c.put(req, copy));
    }
    return res;
  })());
});

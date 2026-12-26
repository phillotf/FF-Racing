// FF Race NEWEST – offline cache. Change VERSION after editing files so the phone picks up the update.
// This version lives beside the older one on the same address, so it only ever touches its own caches ('ffnew-…').
const PREFIX = 'ffnew-', VERSION = PREFIX + 'v27';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// The older version clears every cache but its own when it installs. The page sends this on each start, so the files are put back if they are gone.
self.addEventListener('message', e => {
  if (e.data !== 'check') return;
  e.waitUntil(caches.open(VERSION).then(async c => { for (const a of ASSETS) if (!await c.match(a)) await c.add(a).catch(() => {}); }));
});
// App files: from the cache first (works offline on the water), refreshed in the background when online.
// Anything from another address (the wind forecast) goes straight to the network and is never cached.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const hit = await cache.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if (r && r.ok) cache.put(e.request, r.clone()); return r; }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    return (await net) || new Response('Offline', { status: 503 });
  }));
});

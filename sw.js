// קודם רשת, ואם אין - העותק השמור. כך עדכון מגיע מיד והדף נפתח גם בלי קליטה.
const C = 'valley-evening';
const FILES = ['./', 'icon.png', 'manifest.webmanifest', 'img/house-off.webp', 'img/house-on.webp', 'img/tree.webp', 'img/orange.webp', ...Array.from({ length: 9 }, (_, i) => `img/glass-${i}.webp`)];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || Response.error())));
});

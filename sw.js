/* Nada Saeed Photography · service worker
   Stale-while-revalidate for same-origin GET requests + offline fallback. */

const CACHE = 'nada-saeed-v1';

const CORE = [
  './',
  './index.html',
  './gallery.html',
  './about.html',
  './reviews.html',
  './pricing.html',
  './booking.html',
  './faq.html',
  './contact.html',
  './assets/css/style.css',
  './assets/js/main.js',
  './assets/js/i18n.js',
  './assets/js/lenis.min.js',
  './assets/img/logo-peach.png',
  './assets/img/favicon.svg',
  './assets/img/icons/icon-192.png',
  './manifest.webmanifest',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.allSettled(CORE.map((url) => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.location.origin)) return;

  event.respondWith(
    caches.match(req).then((hit) => {
      const network = fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => {
          if (hit) return hit;
          if (req.mode === 'navigate') return caches.match('./index.html');
          return Response.error();
        });
      return hit || network;
    })
  );
});

const CACHE_NAME = 'think-and-play-v13.0';
const CORE_ASSETS = [
  './',
  './index.html',
  './curriculum-languages.js',
  './curriculum-core.js',
  './curriculum-v10-expansion.js',
  './games-shop-data.js',
  './manifest.json',
  './icon.svg',
  './family-art.jpg',
  './avatar-ester.jpg',
  './avatar-liz.jpg',
  './avatar-demo.jpg'
];
const WORLD_BG_ASSETS = [
  './world-quarto.jpg',
  './world-jardim.jpg',
  './world-confeitaria.jpg',
  './world-praia.jpg',
  './world-floresta.jpg',
  './world-castelo.jpg',
  './world-espaco.jpg',
  './world-beto-carrero.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => {
      caches.open(CACHE_NAME).then((cache) => cache.addAll(WORLD_BG_ASSETS).catch(() => {}));
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  if (
    event.request.mode === 'navigate' ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('/')
  ) {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          return res;
        })
        .catch(() => caches.match(event.request).then((r) => r || caches.match('./index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request).then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      }).catch(() => cached);
      return cached || networkFetch;
    })
  );
});

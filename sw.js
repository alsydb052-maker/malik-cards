const CACHE_NAME = 'malik-cards-v2.1.0';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css',
  './js/audio-map.js',
  './js/sound.js',
  './js/confetti.js',
  './js/illustrations.js',
  './js/cards-part1.js',
  './js/cards-part2.js',
  './js/app.js',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './audio/pack_0.json',
  './audio/pack_1.json',
  './audio/pack_2.json',
  './audio/pack_3.json',
  './audio/pack_4.json',
  './audio/pack_5.json',
  './audio/pack_6.json',
  './audio/pack_7.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Network-first strategy: always gets latest updates when online, falls back to cache offline
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request).then((c) => c || caches.match('./index.html')))
  );
});

const APP_VERSION = '0.6.0';
const CACHE_NAME = `eduflix-v${APP_VERSION}`;

const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './catalog.json',
  `./css/style.css?v=${APP_VERSION}`,
  `./js/app.js?v=${APP_VERSION}`,
  './js/config.js',
  './js/fsm.js',
  './js/storage.js',
  './js/audio-engine.js',
  './js/exporter.js',
  './js/github-api.js',
  './js/catalog.js',
  './js/player.js',
  './js/pwa.js',
  './lessons/struttura-atomo.js',
  './lessons/eruzione-pompei.js',
  './lessons/partita-doppia.js',
  './assets/img/logo.png',
  './assets/thumbnails/eruzione-pompei.png',
  './assets/thumbnails/struttura-atomo.png',
  './assets/thumbnails/partita-doppia.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-maskable-192.png',
  './assets/icons/icon-maskable-512.png',
  './assets/icons/apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        PRECACHE_URLS.map((url) =>
          cache.add(url).catch((err) => {
            console.warn('[SW] Precache skipped:', url, err);
          })
        )
      )
    )
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('eduflix-') && key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || typeof data !== 'object') return;

  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }

  if (data.type === 'GET_VERSION') {
    const port = event.ports && event.ports[0];
    if (port) {
      port.postMessage({ type: 'SW_VERSION', version: APP_VERSION });
    } else if (event.source) {
      event.source.postMessage({ type: 'SW_VERSION', version: APP_VERSION });
    }
  }
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.hostname === 'api.github.com' || url.hostname === 'uploads.github.com') {
    return;
  }

  const isSameOrigin = url.origin === self.location.origin;
  const isCdnAsset =
    url.hostname === 'cdn.jsdelivr.net' ||
    url.hostname === 'fonts.googleapis.com' ||
    url.hostname === 'fonts.gstatic.com';

  if (!isSameOrigin && !isCdnAsset) return;

  // Network-First with Cache Fallback
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.ok) {
          const clone = response.clone();
          caches
            .open(CACHE_NAME)
            .then((cache) => cache.put(event.request, clone))
            .catch(() => {});
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(event.request, { ignoreSearch: false });
        if (cached) return cached;
        if (event.request.mode === 'navigate') {
          const fallback = await caches.match('./index.html');
          if (fallback) return fallback;
        }
        return new Response('Offline — risorsa non disponibile in cache.', {
          status: 503,
          statusText: 'Service Unavailable',
          headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        });
      })
  );
});

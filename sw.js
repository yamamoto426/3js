const CACHE_NAME = 'monster-co-premium-v5-1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './src/css/style.css?v=5.1',
  './src/js/app.js?v=5.1',
  './src/js/three/scene3d.js',
  './src/js/three/quadrupedo.js',
  './src/js/three/vendor/three.module.js',
  './assets/icon-192.svg',
  './assets/icon-512.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    Promise.all([
      caches.keys().then((keys) =>
        Promise.all(keys.filter((key) => key.startsWith('monster-co-') && key !== CACHE_NAME).map((key) => caches.delete(key)))
      ),
      self.clients.claim()
    ])
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const requestUrl = new URL(request.url);
  if (requestUrl.origin !== self.location.origin) return;

  event.respondWith(
    fetch(request).catch(async () => {
      // Consultar únicamente la caché de esta aplicación, no las cachés
      // de otras aplicaciones alojadas en el mismo origen.
      const appCache = await caches.open(CACHE_NAME);
      const cached = await appCache.match(request);
      if (cached) return cached;

      if (request.mode === 'navigate') {
        const appShell = new URL('./index.html', self.registration.scope).href;
        const fallback = await appCache.match(appShell);
        if (fallback) return fallback;
      }

      return new Response('Recurso no disponible sin conexión.', {
        status: 503,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    })
  );
});

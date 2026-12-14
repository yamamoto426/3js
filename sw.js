const CACHE_NAME = 'monster-co-3js-1797217459';
const ASSETS = ['./', './index.html', './src/css/style.css?v=4.2', './src/js/app.js?v=4.2', './src/js/three/scene3d.js', './src/js/three/quadrupedo.js', './src/js/three/vendor/three.module.js', './manifest.json'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)).catch(() => {}));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});

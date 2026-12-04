/* Rutipollo Control · service worker
   - index.html siempre primero desde internet (las versiones nuevas llegan al instante);
     sin conexión, se usa la última copia.
   - Otros archivos del mismo origen: primero caché.
   - Los datos de Firebase NUNCA pasan por aquí (Firestore tiene su propia persistencia). */
const CACHE = 'rutipollo-control-v2';
const BASE = ['./', './index.html', './firebase-config.js', './demo-data.js', './manifest.json',
  './assets/logo.png', './assets/icon-192.png', './assets/icon-512.png', './assets/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // Firebase, CDNs, mapas y APIs: directo a la red
  const esPagina = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
  if (esPagina || url.pathname.endsWith('/firebase-config.js')) {
    e.respondWith(fetch(req).then(r => { const copia = r.clone(); caches.open(CACHE).then(c => c.put(req, copia)); return r; })
      .catch(() => caches.match(req).then(r => r || caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => {
    if (res.ok) { const copia = res.clone(); caches.open(CACHE).then(c => c.put(req, copia)); }
    return res;
  })));
});

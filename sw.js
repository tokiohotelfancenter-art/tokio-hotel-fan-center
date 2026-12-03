/* Service worker du Fan Center : rend le site installable comme une application
   et garde l'interface disponible même sans réseau.
   - fichiers du site : réseau d'abord (toujours la dernière version), copie en cache pour le hors-ligne
   - /api (fil d'actu, chat…) et musique : jamais mis en cache, toujours en direct */
const CACHE = 'thfc-app-v1';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'assets/app/icon-192.png', 'assets/app/icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;                       // YouTube, polices…
  if (url.pathname.startsWith('/api/')) return;                     // données partagées : en direct
  if (req.headers.has('range') || /\.(mp3|m4a|wav|ogg)$/i.test(url.pathname)) return; // musique
  e.respondWith(fetch(req).then((res) => {
    if (res.ok && res.status === 200) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req).then((r) => r || caches.match('index.html'))));
});

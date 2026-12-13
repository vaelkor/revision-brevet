// Hors ligne : on essaie toujours le réseau d'abord (donc toujours la dernière version),
// et si pas de réseau on sert la copie gardée.
const CACHE = 'revision-brevet';
const BASE = ['./', 'index.html', 'data/fiches.json', 'data/faits.json', 'data/sujets.json', 'data/annales.json', 'manifest.webmanifest', 'icone-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, {cache: 'no-cache'}).then(r => {
      if (r.ok) { const copie = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copie)); }
      return r;
    }).catch(() => caches.match(e.request, {ignoreSearch: true}))
  );
});

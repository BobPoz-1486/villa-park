// Offline support: keeps the game playable without Wi-Fi once it has been opened.
// When you change the game, bump VERSION so iPads pick up the new files.
const VERSION = 'villapark-v18';
const FILES = ['./', './index.html', './three.min.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './voices.json'];

// Cache each file on its own, so one missing file can't stop offline mode from turning on.
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(FILES.map(f => c.add(f).catch(() => {})))).then(() => self.skipWaiting()));
});

// Remove only this game's own old files. Other games on the same site keep theirs.
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('villapark-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Network first for the game page (so updates show up), cache as the fallback when offline.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // fonts etc. go straight to the network
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(VERSION).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});

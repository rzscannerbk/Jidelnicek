// Service worker – offline běh. Při každé změně souborů zvyš VERZE (a VER v index.html).
const VERZE = 'hubnuti-1.00';
const SOUBORY = ['./', './index.html', './manifest.json', './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERZE).then(c => c.addAll(SOUBORY)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(k => Promise.all(k.filter(n => n !== VERZE).map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

// Stránka: nejdřív síť (ať se hned projeví nová verze), bez signálu cache.
// Ostatní (fonty, ikony): nejdřív cache, pak síť a uložit.
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  if (r.mode === 'navigate') {
    e.respondWith(
      fetch(r).then(res => { const k = res.clone(); caches.open(VERZE).then(c => c.put('./index.html', k)); return res; })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }
  e.respondWith(
    caches.match(r).then(hit => hit || fetch(r).then(res => {
      if (res.ok || res.type === 'opaque') { const k = res.clone(); caches.open(VERZE).then(c => c.put(r, k)); }
      return res;
    }))
  );
});

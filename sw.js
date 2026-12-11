// Service worker – offline běh. Při každé změně souborů zvyš VERZE (a VER v index.html).
const VERZE = 'hubnuti-1.39';
const SOUBORY = ['./', './index.html', './manifest.json', './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png'];
// cizí zdroje, které se smí uložit pro offline (fonty, knihovny Firebase); Firestore a přihlášení nikdy
const CIZI = ['fonts.googleapis.com', 'fonts.gstatic.com', 'www.gstatic.com'];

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

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const url = new URL(r.url);
  const own = url.origin === self.location.origin;
  if (own && url.pathname.startsWith('/__/')) return;          // přihlašovací stránky Firebase
  if (!own && !CIZI.includes(url.hostname)) return;            // Firestore, Google API apod.

  // Stránka: nejdřív síť, bez signálu cache.
  if (r.mode === 'navigate') {
    e.respondWith(
      fetch(r).then(res => {
        if (res.ok && (url.pathname === '/' || url.pathname.endsWith('index.html'))) {
          const k = res.clone(); caches.open(VERZE).then(c => c.put('./index.html', k));
        }
        return res;
      }).catch(() => caches.match('./index.html'))
    );
    return;
  }
  // ceny z letáků: řeší si je stránka sama (fetch no-store + localStorage)
  if (own && url.pathname.endsWith('/ceny.json')) return;
  // Ostatní: nejdřív cache, pak síť a uložit.
  e.respondWith(
    caches.match(r).then(hit => hit || fetch(r).then(res => {
      if (res.ok || res.type === 'opaque') { const k = res.clone(); caches.open(VERZE).then(c => c.put(r, k)); }
      return res;
    }))
  );
});

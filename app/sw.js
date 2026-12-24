/* Network first, so updates show at once; the saved copy is used when offline. */
const CACHE = 'narayanishila-app-v3';
const SHELL = ['./', 'app.css', 'app.js', 'strings.js', 'kundli.js', 'kundli-more.js', 'match.js', 'advanced.js', 'almanac.js', 'report-text.js', 'pro-text.js', 'report.js', 'pro.js', 'config.js', 'cloud.js', 'astronomy.js', 'data/cities.json', 'manifest.webmanifest', 'img/gate.jpg', 'icons/icon-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('narayanishila-app-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url), font = /^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (url.origin !== location.origin && !font) return;
  const load = () => fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return r;
  });
  e.respondWith(font
    ? caches.match(e.request).then(hit => hit || load())
    : load().catch(() => caches.match(e.request, { ignoreSearch: true }).then(hit => hit || (e.request.mode === 'navigate' ? caches.match('./') : Response.error()))));
});

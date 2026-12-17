// Guarda la app en el equipo para abrirla sin señal. Se actualiza sola al volver la conexión.
const C = 'hermeticidad-campo-1', F = ["./", "manifest.webmanifest", "vendor/barlow-latin-400-normal.woff2", "vendor/barlow-latin-500-normal.woff2", "vendor/barlow-latin-600-normal.woff2", "vendor/barlow-latin-700-normal.woff2", "vendor/barlow-semi-condensed-latin-600-normal.woff2", "vendor/barlow-semi-condensed-latin-700-normal.woff2", "vendor/jspdf.umd.min.js", "iconos/180.png", "iconos/192.png", "iconos/512.png", "iconos/512m.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('hermeticidad-campo-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const k = e.request.mode === 'navigate' ? './' : e.request;
  const red = caches.open(C).then(c => fetch(k, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(k, r.clone()); return r; }));
  e.respondWith(caches.match(k).then(m => m || red)); e.waitUntil(red.catch(() => { }));
});

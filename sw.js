/* Funciona sin conexión: primero intenta la red (para recibir cambios) y si no, usa la copia guardada. */
const CACHE = 'english-stars-v4';
const FILES = ['./','index.html','css/styles.css','js/content-listening.js','js/content-reading.js','js/content-writing.js',
  'js/correct.js','js/listening-b1.js','js/listening-b1plus.js','js/listening-b2.js','js/reading-b1.js','js/reading-b1plus.js','js/reading-b2.js','js/packs.js','js/listening-extra-b1.js','js/listening-extra-b1plus.js','js/listening-extra-b2.js','js/speech.js','js/app.js','vendor/anthropic.js','manifest.webmanifest','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('english-stars-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, {ignoreSearch:true})));
});

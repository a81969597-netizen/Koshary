const CACHE = 'koshari-v43-1';
const FILES = ['./', './index.html', './manifest.webmanifest'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  إذا لم يكن نوع الطلب هو GET، فقم بالخروج.
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).then((res) => {
    const cp = res.clone();
    caches.open(CACHE).then((c) => c.put(e.request, cp)).catch(() => {});
    إرجاع النتيجة؛
  }).catch(() => caches.match('./index.html'))));
});
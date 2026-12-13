// InSort service worker v3: нічого не кешує (щоб застосунок ніколи не показував стару версію).
// Потрібен лише для встановлення застосунку. Старий кеш прибирає при оновленні.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    var had = false;
    try { var ks = await caches.keys(); had = ks.length > 0; await Promise.all(ks.map(function (k) { return caches.delete(k); })); } catch (x) {}
    try { await self.clients.claim(); } catch (x) {}
    if (had) try { var cl = await self.clients.matchAll({ type: 'window' }); cl.forEach(function (c) { try { c.navigate(c.url); } catch (x) {} }); } catch (x) {}
  })());
});
self.addEventListener('fetch', function (e) { /* мережа напряму, без кешу */ });

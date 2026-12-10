const CACHE_NAME = 'aura-pwa-v1';
   const ASSETS = ['./', './index.html', './manifest.json'];

   self.addEventListener('install', (event) => {
     event.waitUntil(
       caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
     );
   });

   self.addEventListener('activate', (event) => {
     event.waitUntil(self.clients.claim());
   });

   self.addEventListener('fetch', (event) => {
     if (event.request.method !== 'GET') return;
     event.respondWith(
       fetch(event.request)
         .then((res) => {
           const copy = res.clone();
           caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
           return res;
         })
         .catch(() => caches.match(event.request))
     );
   });

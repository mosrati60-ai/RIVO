const CACHE_NAME = 'mosrati-cache-v1';
const urlsToCache = [
  './',
  './index.html',
  './manifest.json',
  './logo.png'
];

// Installation (تثبيت التطبيق)
self.addEventListener('install', event => {
  self.skipWaiting(); // تفعيل النسخة الجديدة فوراً
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

// Activate (مسح النسخ القديمة)
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName); // مسح الكاش القديم
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch (جلب التحديثات من الشبكة)
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    fetch(event.request)
      .then(response => {
        // إذا فما تحديث جديد، نخزنو في الكاش
        const responseClone = response.clone();
        caches.open(CACHE_NAME).then(cache => {
          cache.put(event.request, responseClone);
        });
        return response;
      })
      .catch(() => {
        // إذا ما فماش إنترنت، نستعملو الكاش
        return caches.match(event.request);
      })
  );
});

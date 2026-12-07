const CACHE_NAME = 'mosrati-cache-v2'; // Versioned
const urlsToCache = [
  './',
  './index.html',
  './manifest.json',
  './logo.png',
  './splash.png'
];

// Installation
self.addEventListener('install', event => {
  self.skipWaiting(); // Force activate new SW
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

// Activate (Delete old caches)
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch (Network First with Cache Fallback)
self.addEventListener('fetch', event => {
  // Only cache GET requests
  if (event.request.method !== 'GET') return;

  event.respondWith(
    fetch(event.request)
      .then(response => {
        // If network request succeeds, update cache with new response
        const responseClone = response.clone();
        caches.open(CACHE_NAME).then(cache => {
          // Check if the URL is in our cache list
          if (urlsToCache.some(url => event.request.url.includes(url))) {
            cache.put(event.request, responseClone);
          }
        });
        return response;
      })
      .catch(() => {
        // If network fails, try to serve from cache
        return caches.match(event.request);
      })
  );
});

const CACHE_NAME = 'mosrati-v2'; // Version jdida
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './logo.png',
  './splash.png'
];

// Installation: n7ottou l'fichiers fel cache
self.addEventListener('install', (e) => {
  self.skipWaiting(); // Force l'activation direct
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

// Activation: nfass5ou l'cache l9dim
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim()) // Force el contrôle direct
  );
});

// Fetch: Ki y7el l'app, ychouf fil reseau 9bal, ken ma l9ach yjib mel cache
self.addEventListener('fetch', (e) => {
  // Ma nkhedmouch l'cache m3a Firebase wala WhatsApp wala les maps APIs
  if (e.request.url.includes('firebase') || e.request.url.includes('wa.me') || e.request.url.includes('arcgisonline') || e.request.url.includes('nominatim')) {
    return;
  }
  
  e.respondWith(
    fetch(e.request)
      .then((response) => {
        // Nzidou l'fichier jdid fel cache
        const responseClone = response.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(e.request, responseClone);
        });
        return response;
      })
      .catch(() => caches.match(e.request)) // Ken ma famach internet, njibou mel cache
  );
});

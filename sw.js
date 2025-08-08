const CACHE_NAME = "pwa-cache-v1";
const urlsToCache = [
  "index.html",
  "contactUs.html",
  "style.css",
  "app.js",
  "manifest.json",
  "offline-message.json",
  "offline.html",
  "image/photo1.png",
  "image/photo2.png",
  "image/classic.webp",
  "https://jsonplaceholder.typicode.com/posts?_limit=5"
];

// Install
self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(urlsToCache);
    })
  );
});

// Activate
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.map((key) => {
        if (key !== CACHE_NAME) return caches.delete(key);
      }))
    )
  );
  self.clients.claim();
});

// Fetch
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);

  // Cache API data
  if (url.hostname === "jsonplaceholder.typicode.com") {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;

        return fetch(event.request)
          .then((response) => {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
            return response;
          })
          .catch(() => caches.match("offline-message.json"));
      })
    );
    return;
  }

  // Other requests
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return cached || fetch(event.request).catch(() => {
        if (event.request.destination === "document") {
          return caches.match("offline.html");
        }
      });
    })
  );
});

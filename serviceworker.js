const CACHE_NAME = "sukoon-v2";
const URLS_TO_CACHE = [
  "./",
  "./index.html",
  "./offline.html",
  "./css/style.css",
  "./js/index.js",
  "./js/script.js",
  "./logo.png",
  "./images/favicon-enhanced.png",
  "./manifest.json",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(URLS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;

      return fetch(event.request).catch(() => {
        if (
          event.request.mode === "navigate" ||
          (event.request.headers.get("accept") || "").includes("text/html")
        ) {
          return caches.match("./offline.html");
        }
      });
    })
  );
});

self.addEventListener("activate", (event) => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames.map((cacheName) => {
            if (!cacheWhitelist.includes(cacheName)) {
              return caches.delete(cacheName);
            }
            return null;
          })
        )
      )
      .then(() => self.clients.claim())
  );
});

const CACHE = "tiago-surfers-ios-v2";

const FILES = [
  "./",
  "./index.html",
  "./jogo.html",
  "./style.css",
  "./app.js",
  "./fx.js",
  "./manifest.webmanifest",
  "./assets/icon.png",
  "./assets/icon-192.png",
  "./assets/scene-night.webp",
  "./assets/tiago.png",
  "./assets/andre.png",
  "./assets/calabresa.svg",
  "./assets/dance-tiago.webp",
  "./assets/dance-andre.webp",
  "./assets/game-night.webp",
  ...Array.from({length: 16}, (_, i) => `./assets/skins/sk${i}.webp`)
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key !== CACHE).map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (url.pathname.endsWith("/jogo.html")) {
    event.respondWith(
      fetch(request, {cache: "no-cache"})
        .then(response => {
          if (response.ok) {
            caches.open(CACHE).then(cache => cache.put(request, response.clone()));
          }
          return response;
        })
        .catch(async () => {
          return await caches.match(request) || await caches.match("./jogo.html");
        })
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;

      return fetch(request).then(response => {
        if (response.ok) {
          caches.open(CACHE).then(cache => cache.put(request, response.clone()));
        }
        return response;
      });
    })
  );
});

// Service worker: makes TopoQuiz installable and lets it start without internet.
// Strategy: always try the network first (so updates arrive immediately),
// fall back to the cached copy when offline.
const CACHE = "topoquiz-v1";
const APP_FILES = [
  "./",
  "index.html",
  "style.css",
  "app.js",
  "data.js",
  "config.js",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "vendor/leaflet.css",
  "vendor/leaflet.js",
  "vendor/topojson-client.min.js",
  "vendor/countries-50m.js",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(APP_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);
  // Only handle our own files; map tiles, fonts and the online scoreboard go straight to the network.
  if (req.method !== "GET" || url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(url.pathname, copy));
        }
        return res;
      })
      .catch(() =>
        caches.match(url.pathname).then((hit) => hit || caches.match(req, { ignoreSearch: true })).then(
          (hit) => hit || (req.mode === "navigate" ? caches.match("index.html") : Response.error())
        )
      )
  );
});

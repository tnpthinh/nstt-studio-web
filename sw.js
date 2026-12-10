const CACHE_NAME = "nstt-studio-v33";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./engine.js",
  "./app.js",
  "./manifest.webmanifest"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(CORE_ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Data JSONs: cache-first for instant offline load
  if (url.pathname.includes("/data/")) {
    e.respondWith(
      caches.match(req).then((cached) => cached || fetch(req).then((res) => {
        if (res.ok) { const cl = res.clone(); caches.open(CACHE_NAME).then((c) => c.put(req, cl)); }
        return res;
      }))
    );
    return;
  }

  // HTML/JS/CSS: network-first with offline fallback
  e.respondWith(
    fetch(req).then((res) => {
      if (res.ok) { const cl = res.clone(); caches.open(CACHE_NAME).then((c) => c.put(req, cl)); }
      return res;
    }).catch(() => caches.match(req))
  );
});

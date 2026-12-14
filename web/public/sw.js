/**
 * HekaTools - Lightweight Service Worker (PWA)
 * Mendukung instalasi aplikasi di homescreen dan caching aset statis.
 */

const CACHE_NAME = "hekatools-cache-v1";
const STATIC_ASSETS = [
  "/",
  "/index.html",
  "/css/style.css?v=4.2",
  "/js/app.js?v=4.2",
  "/manifest.json",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS).catch((err) => {
        console.warn("[SW] Cache preload partial error:", err);
      });
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const reqUrl = new URL(event.request.url);

  // Jangan cache permintaan API dan streaming
  if (reqUrl.pathname.startsWith("/api/")) {
    return;
  }

  // Network-First untuk berkas HTML/navigasi agar update langsung terlihat
  if (event.request.mode === "navigate" || reqUrl.pathname === "/") {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          const resClone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, resClone));
          return res;
        })
        .catch(() => caches.match("/index.html") || caches.match(event.request))
    );
    return;
  }

  // Stale-While-Revalidate untuk aset CSS/JS/Font
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetched = fetch(event.request).then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const resClone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, resClone));
        }
        return res;
      }).catch(() => null);

      return cached || fetched;
    })
  );
});

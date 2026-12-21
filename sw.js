"use strict";

// Chanti's Wettlounge Service Worker – App-Shell offline verfügbar machen.
// predictions.json wird immer frisch aus dem Netz geladen (network-first),
// damit die tägliche 09:00-Aktualisierung sofort sichtbar ist.
const CACHE = "betai-pro-v72";
const SHELL = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./manifest.json",
  "./icons/icon-192-v3.png",
  "./icons/icon-512-v3.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (url.pathname.endsWith(".mp4")) {
    // Videos (Phönix-Animationen) lädt der Browser direkt, ohne Service Worker
    return;
  }
  if (url.pathname.endsWith("predictions.json") || url.pathname.endsWith("index.html") ||
      url.pathname.endsWith("style.css") || url.pathname.endsWith("app.js") ||
      url.pathname.endsWith("manifest.json") || url.pathname.endsWith("/")) {
    // Daten und App-Dateien: network-first, damit Aktualisierungen (z. B. neue
    // Farben) sofort ankommen; Cache nur als Offline-Notlösung.
    event.respondWith(
      fetch(event.request)
        .then((antwort) => {
          const kopie = antwort.clone();
          caches.open(CACHE).then((cache) => cache.put(event.request, kopie));
          return antwort;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }
  // App-Shell: cache-first
  event.respondWith(
    caches.match(event.request).then((treffer) => treffer || fetch(event.request))
  );
});

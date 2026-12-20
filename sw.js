"use strict";

// CORTEX — работа без интернета.
// Когда обновишь файлы, увеличь число в VERSION (v2, v3...).
const VERSION = "cortex-v1";

const FILES = [
  "./",
  "index.html",
  "style.css",
  "app.js",
  "pages.js",
  "dictionary.js",
  "terms2.js",
  "terms3.js",
  "terms4.js",
  "terms5.js",
  "terms6.js",
  "terms7.js",
  "terms8.js",
  "manifest.json",
  "icon-192.png",
  "icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(VERSION).then(cache => cache.addAll(FILES))
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(names =>
      Promise.all(names.filter(n => n !== VERSION).map(n => caches.delete(n)))
    )
  );
  self.clients.claim();
});

// Сначала сеть (чтобы видеть обновления), без сети — из памяти телефона
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    fetch(event.request)
      .then(response => {
        const copy = response.clone();
        caches.open(VERSION).then(cache => cache.put(event.request, copy));
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});

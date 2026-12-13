"use strict";
/* Karaokê do Sam - service worker simples.
   Estratégia: rede primeiro (network-first) para a página e os arquivos
   do app, para o Sam sempre pegar a versão nova; o cache é só reserva
   para abrir rápido ou sem internet. */

const CACHE = "karaoke-do-sam-v1";
const CASCA = [
  "./",
  "index.html",
  "styles.css",
  "app.js",
  "config.js",
  "manifest.webmanifest",
  "icon.svg",
  "icon-192.png",
  "icon-512.png",
  "apple-touch-icon.png"
];

self.addEventListener("install", evento => {
  evento.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(CASCA))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener("activate", evento => {
  evento.waitUntil(
    caches.keys()
      .then(chaves => Promise.all(chaves.filter(c => c !== CACHE).map(c => caches.delete(c))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", evento => {
  const url = new URL(evento.request.url);
  // Só cuida de arquivos do próprio site; Supabase, YouTube e buscas
  // de música vão direto para a rede, sem cache.
  if (url.origin !== self.location.origin || evento.request.method !== "GET") return;
  evento.respondWith(
    fetch(evento.request)
      .then(resposta => {
        const copia = resposta.clone();
        caches.open(CACHE).then(cache => cache.put(evento.request, copia)).catch(() => {});
        return resposta;
      })
      .catch(() => caches.match(evento.request, { ignoreSearch: true })
        .then(guardado => guardado || caches.match("index.html")))
  );
});

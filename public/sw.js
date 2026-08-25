const CACHE = "starea-mea-v2";
const OFFLINE_URL = "/dashboard";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.add(OFFLINE_URL)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

// Interceptăm doar navigările (încărcări de pagină) pentru fallback offline —
// scripturile/stilurile din /_next/static au hash-uri legate de build și nu
// trebuie servite din cache după un redeploy, altfel apar 404 pe chunk-uri vechi.
self.addEventListener("fetch", (event) => {
  if (event.request.mode !== "navigate") return;

  event.respondWith(
    fetch(event.request).catch(async () => {
      const cached = await caches.match(OFFLINE_URL);
      return cached ?? Response.error();
    })
  );
});

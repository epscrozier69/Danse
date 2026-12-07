// Incrémenter la version à chaque modification de l'application.
const CACHE = "danse-v17";
const SHELL = ["danse.html", "manifest.webmanifest", "lib/xlsx.full.min.js",
  "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png"];

self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })))));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("danse-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Stale-while-revalidate, même origine uniquement (Google et GitHub ne sont pas interceptés).
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(caches.open(CACHE).then(cache => cache.match(req).then(cached => {
    const net = fetch(req.url, { cache: "no-cache" }).then(res => {
      if (res.status === 200) cache.put(req, res.clone());
      return res;
    }).catch(() => cached || (req.mode === "navigate" ? cache.match("danse.html") : Response.error()));
    if (cached) e.waitUntil(net);
    return cached || net;
  })));
});

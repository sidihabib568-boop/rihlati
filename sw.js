// Rihlati service worker — dirsearch-v49-20261230 (cache-bust: network-first, purge old)
const CACHE = "rihlati-shell-dirsearch-v49-20261230";
const CORE = ["./", "./index.html", "./manifest.webmanifest"];
const ICONS = ["./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-192.png", "./icons/icon-maskable-512.png", "./icons/apple-touch-icon.png"];
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then(async (c) => { await c.addAll(CORE); await Promise.allSettled(ICONS.map((u) => c.add(u))); }).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  // Network-first for everything same-origin so design updates are never stale.
  event.respondWith(
    fetch(request, { cache: "no-cache" }).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(request, copy)); }
      return res;
    }).catch(() => caches.match(request).then((hit) => hit || (request.mode === "navigate" ? caches.match("./index.html") : Response.error())))
  );
});

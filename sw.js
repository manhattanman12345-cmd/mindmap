// オンライン時は最新版、オフライン時はキャッシュを使用する Service Worker
const C = "mindmap-1.72.0-1796973810021";
const ASSETS = ["./", "./index.html", "./index-app.js", "./safety.js", "./sync.js", "./manifest.webmanifest", "./icon.png"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(C).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k !== C).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(C).then((cache) => cache.put(e.request, copy));
          return response;
        }
        // サイトが止まっている (404 など) ときも、保存済みのアプリで動き続ける
        return caches.match(e.request, { ignoreSearch: true })
          .then((cached) => cached || (e.request.mode === "navigate" ? caches.match("./index.html") : null))
          .then((cached) => cached || response);
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true })
        .then((cached) => cached || caches.match("./index.html")))
  );
});

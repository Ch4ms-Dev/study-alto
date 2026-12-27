// Caches the app shell and static files only. Anything under /api is never
// touched, so accounts, plans and recovery codes cannot end up in this cache.
const CACHE = "alto-static-2";
const isStatic = (path) =>
  /^\/(_next\/static|art|math|ocr)\//.test(path) || /^\/[\w.-]+\.(woff2|svg|png|webp|webmanifest)$/.test(path);
async function keep(request, response) {
  if (!response.ok || response.type !== "basic") return;
  const cache = await caches.open(CACHE);
  await cache.put(request, response);
  // Hashed files from old versions pile up, so drop the oldest.
  const keys = await cache.keys();
  for (const old of keys.slice(0, Math.max(0, keys.length - 160))) await cache.delete(old);
}
self.addEventListener("install", (e) =>
  e.waitUntil(
    (async () => {
      const shell = await fetch("/", { credentials: "omit", cache: "no-store" });
      const html = await shell.clone().text();
      await keep("/", shell);
      const files = new Set(html.match(/\/_next\/static\/[\w./~-]+\.(?:js|css|woff2)/g));
      await Promise.all(
        [...files, "/favicon.svg"].map((f) => fetch(f).then((r) => keep(f, r)).catch(() => {})),
      );
      await self.skipWaiting();
    })(),
  ),
);
self.addEventListener("activate", (e) =>
  e.waitUntil(
    (async () => {
      for (const k of await caches.keys()) if (k.startsWith("alto-") && k !== CACHE) await caches.delete(k);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin || url.pathname.startsWith("/api")) return;
  if (e.request.mode === "navigate") {
    if (url.pathname !== "/") return;
    e.respondWith(
      fetch(e.request)
        .then((r) => {
          e.waitUntil(keep("/", r.clone()));
          return r;
        })
        .catch(async () => (await caches.match("/")) || Response.error()),
    );
  } else if (isStatic(url.pathname))
    e.respondWith(
      caches.match(e.request, { ignoreVary: true }).then(
        (hit) =>
          hit ||
          fetch(e.request).then((r) => {
            e.waitUntil(keep(e.request, r.clone()));
            return r;
          }),
      ),
    );
});

const CACHE_NAME = "atqan-arabic-shell-v9";
const APP_SHELL = ["/", "/manifest.webmanifest"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))),
    ),
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;

  const request = event.request;
  const isNav = request.mode === "navigate";
  const isVersioned = /^\/app\.(js|css)$/.test(requestUrl.pathname) && requestUrl.searchParams.has("v") && requestUrl.searchParams.get("v") !== "nf";

  // الملفات ذات رقم الإصدار (app.js / app.css): من الذاكرة أولًا لسرعة فتح التطبيق المثبّت
  if (isVersioned) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(request).then((hit) =>
          hit ||
          fetch(request).then((res) => {
            if (res && res.ok) cache.put(request, res.clone());
            return res;
          }),
        ),
      ),
    );
    return;
  }

  const fresh = isNav || request.destination === "iframe" || /\.(html|json)$/.test(requestUrl.pathname);
  event.respondWith(
    fetch(request, fresh ? { cache: "no-store" } : undefined).catch(() =>
      caches.match(request).then((cached) => cached || (isNav ? caches.match("/") : Response.error())),
    ),
  );
});

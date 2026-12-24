const CACHE_NAME = "atqan-arabic-shell-v10";
const RT_CACHE = "atqan-runtime-v1";
const RT_MAX = 500;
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
      Promise.all(keys.filter((key) => key !== CACHE_NAME && key !== RT_CACHE).map((key) => caches.delete(key))),
    ),
  );
  self.clients.claim();
});

async function trim(cache) {
  const keys = await cache.keys();
  if (keys.length > RT_MAX) await Promise.all(keys.slice(0, keys.length - RT_MAX).map((k) => cache.delete(k)));
}

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;
  if (event.request.headers.has("range")) return;
  if (/\.(mp4|webm|mov|mkv)$/i.test(requestUrl.pathname)) return;
  if (requestUrl.pathname === "/version.json") return;

  const request = event.request;
  const isNav = request.mode === "navigate";
  const isVersioned = /^\/app\.(js|css)$/.test(requestUrl.pathname) && requestUrl.searchParams.has("v") && requestUrl.searchParams.get("v") !== "nf";

  // app.js / app.css بإصدار محدد: من الذاكرة أولًا (سريع ويعمل بلا إنترنت)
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

  // الصفحات وملفات json/js الخاصة بالمحتوى: الشبكة أولًا (دائمًا الأحدث) وتُحفظ نسخة لتعمل بلا إنترنت
  const fresh = isNav || request.destination === "iframe" || /\.(html|json|js)$/.test(requestUrl.pathname);
  if (fresh) {
    event.respondWith(
      fetch(request, { cache: "no-store" })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(RT_CACHE).then((c) => c.put(isNav && requestUrl.pathname === "/" ? "/" : request, copy).then(() => trim(c)));
          }
          return res;
        })
        .catch(async () => {
          const rt = await caches.open(RT_CACHE);
          const sh = await caches.open(CACHE_NAME);
          for (const c of [rt, sh]) {
            const a = await c.match(request);
            if (a) return a;
          }
          for (const c of [rt, sh]) {
            const a = await c.match(request, { ignoreSearch: true });
            if (a) return a;
          }
          if (isNav) {
            for (const c of [rt, sh]) {
              const a = await c.match("/");
              if (a) return a;
            }
          }
          return Response.error();
        }),
    );
    return;
  }

  // الصور والخطوط والصوتيات وغيرها: من الذاكرة فورًا ثم تُحدَّث في الخلفية
  event.respondWith(
    caches.open(RT_CACHE).then((cache) =>
      cache.match(request).then((hit) => {
        const net = fetch(request)
          .then((res) => {
            if (res && res.ok && res.status === 200) {
              cache.put(request, res.clone()).then(() => trim(cache));
            }
            return res;
          })
          .catch(() => hit || Response.error());
        return hit || net;
      }),
    ),
  );
});

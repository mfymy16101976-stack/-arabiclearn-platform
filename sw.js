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
  // وضع عدم الاتصال: كل ما يُفتح مع الإنترنت يُحفظ تلقائيًا ويُعرض من الذاكرة عند انقطاعه
  const p = requestUrl.pathname;
  if (request.headers.has("range") || /\.(mp4|webm|mov|pdf)$/i.test(p)) return;
  const isMedia = /\.(png|jpe?g|webp|gif|svg|ico|mp3|m4a|ogg|wav|woff2?|ttf)$/i.test(p);
  const fresh = isNav || request.destination === "iframe" || /\.(html|json|js|css)$/.test(p);
  const RT = "atqan-rt-v1";
  const store = (res) => {
    if (res && res.ok && res.type === "basic") {
      const copy = res.clone();
      caches.open(RT).then((c) => c.put(request, copy).then(() => trim(c)));
    }
    return res;
  };
  const offline = () =>
    caches.match(request).then((hit) =>
      hit || caches.match(request, { ignoreSearch: true }).then((h2) =>
        h2 || (isNav ? caches.match("/") : Response.error())));
  if (isMedia && !isNav) {
    // الصور والصوت: من الذاكرة أولًا ثم تُحدَّث في الخلفية
    event.respondWith(
      caches.match(request).then((hit) => {
        const net = fetch(request).then(store).catch(() => hit || Response.error());
        return hit || net;
      }),
    );
    return;
  }
  event.respondWith(
    fetch(request, fresh ? { cache: "no-store" } : undefined).then(store).catch(offline),
  );
});

let trimming = false;
function trim(c) {
  if (trimming) return;
  trimming = true;
  c.keys().then((ks) => {
    const extra = ks.length - 900;
    return extra > 0 ? Promise.all(ks.slice(0, extra).map((k) => c.delete(k))) : null;
  }).finally(() => { trimming = false; });
}

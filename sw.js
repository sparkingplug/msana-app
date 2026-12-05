const CACHE_NAME = "kech-pwa-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./store.html",
  "./drive.html",
  "./boss.html",
  "./manifest.json",
  "./icon-customer.png",
  "./icon-store.png",
  "./icon-driver.png",
  "./icon-boss.png"
];

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = e.request.url;
  if (url.includes("supabase.co") || url.includes("telegram.org") || url.includes("osrm.org")) {
    return;
  }
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(e.request, clone));
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});

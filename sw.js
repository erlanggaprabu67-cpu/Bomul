/* Bomul PWA service worker. Naikkan nomor V setiap kali file aplikasi diganti. */
const V = "bomul-v12";
const FONTS = "bomul-fonts-v1";
const CORE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(V).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== V && k !== FONTS).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Cache dulu, lalu perbarui di latar belakang (stale-while-revalidate). */
function swr(req, name, opts) {
  return caches.open(name).then((cache) =>
    cache.match(req, opts).then((hit) => {
      const net = fetch(req).then((res) => {
        if (res && (res.ok || res.type === "opaque")) cache.put(req, res.clone());
        return res;
      }).catch(() => null);
      return hit || net.then((r) => r || Response.error());
    })
  );
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    if (req.mode === "navigate") {
      e.respondWith(
        caches.match("./index.html").then((hit) => {
          const net = fetch(req).then((res) => {
            if (res && res.ok) caches.open(V).then((c) => c.put("./index.html", res.clone()));
            return res;
          }).catch(() => null);
          return hit || net.then((r) => r || caches.match("./"));
        })
      );
      return;
    }
    e.respondWith(swr(req, V, { ignoreSearch: true }));
    return;
  }
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(swr(req, FONTS));
  }
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const c of list) { if ("focus" in c) return c.focus(); }
      return self.clients.openWindow("./");
    })
  );
});
